# Escaleasy Site Institucional

Site público independente do aplicativo Escaleasy, voltado a médicos que buscam plantões.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Configuração

Copie `.env.example` para `.env.local` e ajuste:

- `VITE_APP_URL`: URL do aplicativo para cadastro e login.
- `VITE_SITE_URL`: domínio institucional futuro.
- `VITE_CONTACT_EMAIL`: e-mail público.
- `VITE_CONTACT_PHONE`: telefone institucional, sem integração com mensageiros.
- `VITE_INSTAGRAM_URL`: perfil oficial no Instagram.

Os valores atuais são provisórios e devem ser substituídos quando o domínio e os canais definitivos forem definidos.

## Formulário de demonstração

O formulário implementa a experiência completa de interface e confirmação local. Antes da publicação, conecte o envio a uma API, CRM ou serviço de formulários com consentimento e política de privacidade revisados.
