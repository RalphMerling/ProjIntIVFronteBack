# Muito Além do Turismo

Aplicativo mobile de turismo brasileiro desenvolvido como Projeto Integrador IV. Conecta turistas a guias locais certificados em diversas cidades do Brasil, permitindo explorar regiões, descobrir guias e realizar cadastros.

---

## Sobre o Projeto

O **Muito Além do Turismo** é uma plataforma que reúne guias de turismo credenciados (com Cadastur) e turistas que desejam explorar o Brasil de forma autêntica. O app exibe guias organizados por cidade e região, com informações como avaliação, preço por dia, idiomas, especialidades e anos de experiência.

### Funcionalidades

- Login para usuários e guias
- Cadastro de usuário (nome, email, telefone, senha)
- Cadastro de guia turístico em 3 etapas (dados pessoais → experiência/idiomas → foto de perfil)
- Exploração de regiões do Brasil (Norte, Nordeste, Centro-Oeste, Sudeste e Sul)
- Listagem de guias por cidade (Manaus, Belém, Salvador, Fortaleza, Brasília, Chapada Diamantina, Rio de Janeiro, São Paulo, Gramado e Florianópolis)

---

## Tecnologias Utilizadas

| Camada | Tecnologia |
|---|---|
| Frontend | React Native com Expo |
| Backend | Java com Spring Boot |
| Banco de dados | H2 (em memória) |
| Navegação | React Navigation (Stack) |

---

## Estrutura do Projeto

```
ralph/
├── ProjIntIV-BackEnd/    # API REST em Spring Boot
└── ProjIntIV-FrontEnd/   # App mobile em React Native/Expo
```

---

## Pré-requisitos

- **Node.js** (v18 ou superior)
- **Java JDK 17** ou superior
- **Maven** (ou usar o `mvnw` incluído no projeto)
- **Expo Go** instalado no celular (para testar no dispositivo físico)

---

## Como Rodar o Backend

### Pelo IntelliJ IDEA

1. Abra a pasta `ProjIntIV-BackEnd` no IntelliJ
2. Aguarde o Maven baixar as dependências
3. Clique em **Run** no arquivo `TurismoApplication.java`
4. O servidor inicia na porta **8080**

### Pelo Terminal

```bash
cd ProjIntIV-BackEnd
./mvnw spring-boot:run
```

> No Windows use `mvnw.cmd spring-boot:run`

Quando aparecer no console:
```
Tomcat started on port(s): 8080 (http)
```
o backend está pronto.

### Banco de Dados (H2 Console)

O banco é em memória e é populado automaticamente com dados de exemplo ao iniciar.

Acesse o painel do banco pelo navegador:
```
http://localhost:8080/h2-console
```

Configurações de acesso:
- **JDBC URL:** `jdbc:h2:mem:turismodb`
- **User:** `sa`
- **Password:** *(deixar em branco)*

> **Atenção:** por ser um banco em memória, os dados são apagados toda vez que o backend é reiniciado.

---

## Como Rodar o Frontend

### Instalar dependências (somente na primeira vez)

```bash
cd ProjIntIV-FrontEnd
npm install
```

---

### Rodar na Web (navegador)

É a forma mais simples para testar. O `localhost` funciona diretamente.

```bash
npx expo start --web
```

O app abre automaticamente no navegador em `http://localhost:8081`.

> Certifique-se de que o `BASE_URL` em `src/services/api.js` está assim:
> ```js
> const BASE_URL = 'http://localhost:8080';
> ```

---

### Rodar no Celular (dispositivo físico com Expo Go)

1. Instale o app **Expo Go** no celular (Android ou iOS)
2. Certifique-se de que o celular e o computador estão na **mesma rede Wi-Fi**
3. Descubra o IP local do computador:
   - **Windows:** abra o terminal e rode `ipconfig` → procure o *Endereço IPv4*
   - **Mac/Linux:** rode `ifconfig | grep "inet "` → procure algo como `192.168.x.x`
4. Atualize o `src/services/api.js`:
   ```js
   const BASE_URL = 'http://192.168.x.x:8080'; // substitua pelo seu IP
   ```
5. Inicie o Expo:
   ```bash
   npx expo start
   ```
6. Escaneie o QR Code que aparecer no terminal com o app Expo Go

---

### Rodar no Emulador Android (Android Studio)

1. Abra o Android Studio e inicie um AVD (emulador)
2. Atualize o `src/services/api.js`:
   ```js
   const BASE_URL = 'http://10.0.2.2:8080';
   ```
3. Inicie o Expo:
   ```bash
   npx expo start --android
   ```

> `10.0.2.2` é o alias padrão do emulador Android para acessar o `localhost` do computador host.

---

### Rodar no Simulador iOS (Mac com Xcode)

```bash
npx expo start --ios
```

> No iOS Simulator o `localhost` funciona normalmente, então mantenha:
> ```js
> const BASE_URL = 'http://localhost:8080';
> ```

---

## Como Testar

### Credenciais de Exemplo (já cadastradas no banco)

**Usuário:**
| Campo | Valor |
|---|---|
| Email | `teste@email.com` |
| Senha | `senha123` |

**Guias** (exemplos):
| Nome | Email | Cidade | Senha |
|---|---|---|---|
| Gabriel Fonseca | `gabriel@turismo.com` | Manaus | `senha123` |
| Thiago Lima | `thiago@turismo.com` | Salvador | `senha123` |
| Eduardo Mendes | `eduardo@turismo.com` | Brasília | `senha123` |
| Marcelo Dias | `marcelo@turismo.com` | Chapada Diamantina | `senha123` |
| Thiago Souza | `thiago.rio@turismo.com` | Rio de Janeiro | `senha123` |

> A senha de todos os guias pré-cadastrados é `senha123`.

### Fluxo de Teste

1. **Login com usuário existente** → use `teste@email.com` / `senha123`
2. **Cadastro de novo usuário** → acesse "Ainda não tem conta?" na tela de login
3. **Cadastro de guia** → acesse "É guia de turismo?" na tela de login (3 etapas)
4. **Explorar regiões** → após login, navegue pelas regiões do Brasil
5. **Ver guias por cidade** → selecione uma região e depois uma cidade

### Endpoints da API

| Método | Endpoint | Descrição |
|---|---|---|
| `POST` | `/api/usuarios/login` | Login de usuário |
| `POST` | `/api/usuarios/cadastro` | Cadastro de usuário |
| `POST` | `/api/guias/login` | Login de guia |
| `POST` | `/api/guias/cadastro` | Cadastro de guia |
| `GET` | `/api/guias` | Lista todos os guias |
| `GET` | `/api/guias?cidade=Manaus` | Lista guias por cidade |

---

## Observações

- O banco de dados H2 é reiniciado junto com o backend — todos os cadastros feitos durante o teste são perdidos ao reiniciar o servidor
- Para alterar a porta do backend, edite `ProjIntIV-BackEnd/src/main/resources/application.properties` e mude `server.port`
- Lembre-se de atualizar o `BASE_URL` no frontend sempre que mudar a forma de rodar (web, emulador, celular físico)
