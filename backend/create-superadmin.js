const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

async function createSuperAdmin() {
  const prisma = new PrismaClient();

  try {
    console.log('🔍 Verificando se já existe um superadmin...');

    // Verificar se já existe algum usuário com role 'superadmin'
    const existingSuperAdmin = await prisma.user.findFirst({
      where: {
        role: 'superadmin',
        deletedAt: null,
      },
    });

    if (existingSuperAdmin) {
      console.log('⚠️ Superadmin já existe:', existingSuperAdmin.email);
      return;
    }

    console.log('🏗️ Criando conta administrativa...');

    // Criar conta administrativa para o superadmin
    const adminAccount = await prisma.account.create({
      data: {
        name: 'Sistema Administrativo',
        domain: 'admin',
        plan: 'enterprise',
      },
    });

    console.log('👤 Criando superadmin...');

    // Hash da senha
    const passwordHash = await bcrypt.hash('superadmin123', 10);

    // Criar usuário superadmin
    const superAdmin = await prisma.user.create({
      data: {
        name: 'Super Admin',
        email: 'superadmin@nexusvision.com',
        password: passwordHash,
        phone: '(11) 99999-9999',
        accountId: adminAccount.id,
        role: 'superadmin',
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        accountId: true,
      },
    });

    console.log('✅ Superadmin criado com sucesso!');
    console.log('📧 Email:', superAdmin.email);
    console.log('🔑 Senha: superadmin123');
    console.log('🎯 Role:', superAdmin.role);
    console.log('🏢 Account ID:', superAdmin.accountId);

    console.log('\n🔐 Faça login com essas credenciais para obter o token do superadmin.');
    console.log('📡 Use POST /auth/login com o email e senha acima.');

  } catch (error) {
    console.error('❌ Erro ao criar superadmin:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Executar apenas se chamado diretamente
if (require.main === module) {
  createSuperAdmin();
}

module.exports = { createSuperAdmin };

