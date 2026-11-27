import axios from "axios";

// URL relativa: as chamadas vão para a própria aplicação
// (localhost no `npm run dev`, o domínio da Vercel em produção).
const api = axios.create({
  baseURL: "/",
});

export default api;
