export function friendlyError(error: unknown): string {
 const code = (error as { code?: string })?.code ?? '';
 const messages: Record<string,string> = {
  'auth/invalid-credential':'E-mail ou senha incorretos.', 'auth/email-already-in-use':'Este e-mail já está cadastrado.', 'auth/invalid-email':'Informe um e-mail válido.', 'auth/weak-password':'A senha deve ter ao menos 6 caracteres.', 'auth/too-many-requests':'Muitas tentativas. Aguarde um pouco e tente novamente.', 'auth/network-request-failed':'Falha de conexão. Verifique sua internet.', 'auth/user-not-found':'Não encontramos uma conta com este e-mail.'
 };
 return messages[code] ?? 'Não foi possível concluir. Tente novamente.';
}
