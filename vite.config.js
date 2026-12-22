import { defineConfig } from 'vite'

export default defineConfig({
  // Only expose a capability flag. Mail credentials belong to the function.
  define: {
    __MAIL_ENABLED__: JSON.stringify(Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)),
  },
})
