document.addEventListener('DOMContentLoaded', () => {
    
    // VARIÁVEIS DE SIMULAÇÃO (Usaremos o Session Storage para simular a conta criada)
    const SIMULATED_ACCOUNT_KEY = 'cyberx_simulated_account';
    
    // Função Auxiliar para Exibir Mensagens de Erro
    function displayError(formElement, message) {
        // Remove erros antigos
        formElement.querySelectorAll('.error-message').forEach(el => el.remove());
        
        // Cria um novo elemento de parágrafo
        const errorMessage = document.createElement('p');
        errorMessage.classList.add('error-message');
        errorMessage.textContent = message;
        
        // Adiciona a mensagem antes do botão de submit
        formElement.querySelector('button[type="submit"]').insertAdjacentElement('beforebegin', errorMessage);
    }
    
    // -----------------------------------------------------------
    // LÓGICA DE CADASTRO (cadastro.html)
    // -----------------------------------------------------------
    const cadastroForm = document.getElementById('cadastro-form');
    if (cadastroForm) {
        cadastroForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const usuario = document.getElementById('cadastro-usuario').value;
            const email = document.getElementById('cadastro-email').value;
            const senha = document.getElementById('cadastro-senha').value;
            const confirmaSenha = document.getElementById('cadastro-confirma-senha').value;

            // Limpeza de erros anteriores
            cadastroForm.querySelectorAll('.error-message').forEach(el => el.remove());

            // 1. Verifica se as senhas são iguais
            if (senha !== confirmaSenha) {
                displayError(cadastroForm, 'As senhas digitadas não coincidem!');
                return;
            }
            
            // 2. Verifica comprimento da senha
            if (senha.length < 6) {
                 displayError(cadastroForm, 'A senha deve ter no mínimo 6 caracteres.');
                 return;
            }

            // --- SIMULAÇÃO DE CRIAÇÃO DE CONTA E ENVIO DE SENHA POR EMAIL ---
            // Em um sistema real, aqui você faria uma chamada API para salvar no banco.
            
            const newAccount = {
                usuario: usuario,
                email: email,
                senha: senha // Em um sistema real, a senha seria HASHED e NUNCA salva em texto simples.
            };
            
            // Guarda a conta criada no Session Storage para simular um "banco de dados"
            sessionStorage.setItem(SIMULATED_ACCOUNT_KEY, JSON.stringify(newAccount));
            
            // Redireciona para a tela de sucesso do cadastro
            window.location.href = 'sucesso-cadastro.html';
        });
    }

    // -----------------------------------------------------------
    // LÓGICA DE LOGIN (login.html)
    // -----------------------------------------------------------
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const usuarioOuEmail = document.getElementById('login-usuario').value;
            const senha = document.getElementById('login-senha').value;

            // Limpeza de erros anteriores
            loginForm.querySelectorAll('.error-message').forEach(el => el.remove());

            // Pega a conta simulada do Session Storage
            const savedAccountString = sessionStorage.getItem(SIMULATED_ACCOUNT_KEY);

            if (!savedAccountString) {
                displayError(loginForm, 'Nenhuma conta cadastrada. Cadastre-se primeiro!');
                return;
            }

            const savedAccount = JSON.parse(savedAccountString);

            // 1. Verifica se o usuário/email e a senha coincidem
            const isMatch = (usuarioOuEmail === savedAccount.usuario || usuarioOuEmail === savedAccount.email) && 
                            senha === savedAccount.senha;

            if (isMatch) {
                // **SUCESSO:** Redireciona para a página principal (simulada)
                alert(`Login realizado com sucesso! Bem-vindo(a), ${savedAccount.usuario}. Você será redirecionado para a página principal.`);
                
                // Redirecionamento para a página principal
                // Mude 'pagina-principal.html' para o seu destino real
                window.location.href = 'index.html'; 
            } else {
                // **FALHA:** Exibe erro de credenciais
                displayError(loginForm, 'Usuário, E-mail ou Senha inválidos. Tente novamente.');
            }
        });
    }

    // -----------------------------------------------------------
    // LÓGICA DE RECUPERAÇÃO DE SENHA (esqueci-senha.html)
    // -----------------------------------------------------------
    const recoveryForm = document.getElementById('recovery-form');
    if (recoveryForm) {
        recoveryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('recovery-email').value;
            const confirmarEmail = document.getElementById('recovery-confirmar-email').value;

            // Limpeza de erros anteriores
            recoveryForm.querySelectorAll('.error-message').forEach(el => el.remove());

            // 1. Verifica se os e-mails são iguais
            if (email !== confirmarEmail) {
                displayError(recoveryForm, 'Os e-mails digitados não coincidem.');
                return;
            }

            // --- SIMULAÇÃO DE ENVIO DE E-MAIL ---
            // Em um sistema real, você faria uma chamada para a API que enviaria o link de redefinição.

            // Simulação de verificação se o e-mail existe
            const savedAccountString = sessionStorage.getItem(SIMULATED_ACCOUNT_KEY);
            let emailExists = false;
            
            if (savedAccountString) {
                const savedAccount = JSON.parse(savedAccountString);
                if (savedAccount.email === email) {
                    emailExists = true;
                }
            }
            
            if (emailExists) {
                // Se o e-mail existir, simula o sucesso e redireciona
                window.location.href = 'sucesso-senha.html';
            } else {
                 // Caso o e-mail não exista
                displayError(recoveryForm, 'E-mail não encontrado. Por favor, verifique e tente novamente.');
            }
            const contactForm = document.getElementById('recovery-form'),
      contactMessage = document.getElementById('recovery-email')  

const sendEmail = (e) => {
    e.preventDefault()

    // serviceID - templateID - #form - publicKey
    emailjs.sendForm('service_e8a7b55', 'template_3cuyr41', '#contact-form', 'gqNocGhH4RhZ344NG')
    .then(() => {
        contactMessage.textContent = 'Mensagem enviada com sucesso ✅'

        setTimeout(() => {
            contactMessage.textContent = ''
        }, 5000)

        contactForm.reset()
    }, () => {
        contactMessage.textContent = 'Mensagem não enviada, erro no serviço ❌'
    })
}

contactForm.addEventListener('submit', sendEmail)
        });
    }
});
// 