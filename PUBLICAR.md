# Colocar o DATA CENTER no ar com o GitHub (sem Firebase)

## Como funciona
1. **GitHub Pages** guarda e mostra o site num link fixo: `https://SEU-UTILIZADOR.github.io/datacenter/`.
2. **O seu computador** corre o programa `DataCenter.exe` (pacote DataCenter_Servidor). Ele guarda os dados, os
   utilizadores (administradores e clientes) e os ficheiros, e verifica o nome e a senha de cada pessoa.
3. **Um túnel da Internet** (incluído no programa) torna o seu computador acessível ao site.
4. Cada pessoa abre o link, entra com o nome e a senha que o administrador lhe deu e vê as alterações em poucos
   segundos, sem recarregar, e pode usar o chat e pedir serviços dentro do site.

Limites: o seu computador tem de estar ligado, com o programa aberto, para o site funcionar. Se estiver desligado, o site
avisa os utilizadores. Os dados só existem no seu computador: faça cópias da pasta `dados`.

## A. Criar o repositório no GitHub (sem instalar nada)
1. Crie uma conta em https://github.com/signup (ou entre).
2. Clique em **+** (canto superior direito) > **New repository**. Nome: `datacenter`. Escolha **Public** (o GitHub Pages
   gratuito exige repositório público). **Create repository**.
3. Clique em **uploading an existing file**, arraste todo o conteúdo da pasta `datacenter` deste pacote e clique em
   **Commit changes**. (Os ficheiros que começam por ponto podem ficar de fora.)

*Alternativa automática:* instale o Git e o GitHub CLI e execute `publicar.bat` (Windows) ou `publicar.sh` (Mac/Linux).
Os scripts não foram testados: se falharem, use o caminho acima.

## B. Activar o site
1. No repositório: **Settings** > **Pages**.
2. Em *Build and deployment*: **Deploy from a branch**, *Branch* `main`, pasta `/ (root)`, **Save**.
3. Em 1 a 2 minutos aparece o endereço `https://SEU-UTILIZADOR.github.io/datacenter/`. Este é o link a partilhar.

## C. Ligar o seu computador
1. Extraia o pacote **DataCenter_Servidor** e abra `DataCenter.exe` (veja o LEIAME.txt dele). Crie o utilizador e a senha do
   proprietário.
2. A janela preta mostra o **Endereço público (Internet)**, do tipo `https://xxxx.trycloudflare.com`. Ele muda sempre que
   o programa é aberto. Escolha como o site o encontra:

**Forma automática (recomendada)**
1. No GitHub, clique na sua foto (canto superior direito) > **Settings** > **Developer settings** > **Personal access
   tokens** > **Fine-grained tokens** > **Generate new token**.
2. Dê um nome, escolha a validade, em *Repository access* escolha **Only select repositories** e seleccione `datacenter`.
3. Em *Permissions > Repository permissions* ponha **Contents** em **Read and write**. Clique em **Generate token** e
   copie o token (só aparece uma vez).
4. No computador, abra o ficheiro `configuracao.json` (ao lado do DataCenter.exe), e em `"github"` escreva
   `"repo": "SEU-UTILIZADOR/datacenter"` e `"token": "O-TOKEN-COPIADO"`. Guarde, feche o programa e abra-o outra vez.
5. A janela deve dizer "Endereço publicado no GitHub". A partir daqui o site encontra o servidor sozinho, sempre.
O token é como uma senha: não o ponha no repositório nem o partilhe.

**Forma manual (sem token)**
- Sempre que abrir o programa, no GitHub abra o ficheiro `servidor.json`, clique no lápis e escreva
  `{"url": "https://xxxx.trycloudflare.com"}` (o endereço da janela preta), e confirme com **Commit changes**.
- Ou envie o link do site seguido de `?s=` e o endereço, por exemplo
  `https://SEU-UTILIZADOR.github.io/datacenter/?s=https://xxxx.trycloudflare.com`.

## D. Gerir os utilizadores e partilhar o link
1. Abra o link do site, escolha **Administrador** e entre com o nome e a senha do proprietário.
2. Em **Utilizadores** cadastre os clientes e os administradores (nome e senha de cada um). Entregue a senha em separado.
3. Em **Definições > Partilhar acesso**, ou no botão **Partilhar**, gere o convite com o link e o código QR, para WhatsApp ou email.
4. Cada pessoa abre o link, escolhe **Administrador** ou **Cliente**, e entra com o nome e a senha que recebeu.

## E. Instalar como aplicativo
- Computador (Chrome ou Edge): ícone **Instalar** na barra de endereço.
- Android (Chrome): menu ⋮ > **Instalar aplicação**. iPhone (Safari): Partilhar > **Adicionar ao ecrã principal**.

## F. Actualizar o site
No repositório, abra o ficheiro a mudar, clique no lápis (**Edit**) e **Commit changes**; ou **Add file > Upload files**
para enviar uma versão nova de `index.html`.

## Segurança e notas
- O código do site é público; os dados não saem do seu computador. Use senhas fortes. Depois de 8 tentativas falhadas, o
  endereço fica bloqueado 10 minutos.
- O túnel gratuito da Cloudflare não tem garantia de disponibilidade e pode ser lento. Para um uso profissional, considere um
  túnel nomeado ou um servidor próprio.
- Domínio próprio (por exemplo datacenter.co.mz): Settings > Pages > Custom domain, e descomente `DC_GITHUB` no `config.js`.

## Se algo falhar
- **"Não foi possível ligar ao servidor do proprietário":** o programa está fechado, o computador está sem Internet, ou o
  endereço mudou e o `servidor.json` ainda não foi actualizado (forma manual).
- **O site abre mas pede o endereço do servidor:** use o campo "Endereço do servidor" e cole o endereço público da janela preta.
- **"Nome ou senha incorrectos":** confira o tipo de acesso (Administrador ou Cliente) e o nome exactamente como foi cadastrado.
- Depois de qualquer correcção, abra o site e carregue em Ctrl+F5.

## Se os utilizadores não conseguem entrar ("Nome ou senha incorrectos" ou "Administrador não cadastrado")
1. **Veja o aviso no ecrã de entrada.** Se aparecer "Atenção: modo local", o site NÃO está ligado ao seu servidor: os dados ficam só
   no navegador de quem os cadastrou e as outras pessoas não os vêem. Isto acontece se abrir o ficheiro HTML directamente, ou se usar
   uma versão antiga do site. Use o `index.html` e o `config.js` deste pacote e ligue o servidor (passo C). Nas versões novas, um site
   num endereço público sem servidor mostra "Não foi possível ligar ao servidor do proprietário" em vez de guardar dados sozinho.
2. **Tipo de acesso.** O ecrã de entrada tem "Entrar como: automático" (já escolhe Administrador ou Cliente pelo nome). Se escolher
   "Administrador" para um cliente, falha.
3. **Nome exacto.** Escreva o nome como foi cadastrado em Utilizadores (maiúsculas e minúsculas não importam, mas espaços e
   acentos sim). A senha tem pelo menos 4 caracteres e a senha entregue deve ser a que o administrador escreveu no cadastro.
4. **O servidor tem de ser o mesmo.** Quem cadastra e quem entra têm de usar o mesmo DataCenter.exe (o mesmo computador).
   Confirme que o endereço publicado no `servidor.json` é o da janela preta actual.
5. **Muitas tentativas falhadas** bloqueiam o endereço 10 minutos.
6. Depois de actualizar ficheiros no GitHub, espere 2 minutos e carregue em Ctrl+F5.
