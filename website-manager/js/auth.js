const cfg = window.BMT_MANAGER_CONFIG;
const client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, { auth: { experimental: { passkey: true } } });
window.bmtManagerSupabase = client;

async function managerSignIn(email, password) {
  return client.auth.signInWithPassword({ email, password });
}
async function managerSendReset(email) {
  return client.auth.resetPasswordForEmail(email, { redirectTo: new URL("reset-password.html", window.location.href).href });
}
async function managerRequireSession() {
  let { data, error } = await client.auth.getSession();
  if (!error && data.session) {
    const verified = await client.auth.getUser();
    if (!verified.error && verified.data?.user) return data.session;
  }
  const renewed = await client.auth.refreshSession();
  if (renewed.error || !renewed.data?.session) {
    window.location.replace("login.html");
    return null;
  }
  const verified = await client.auth.getUser();
  if (verified.error || !verified.data?.user) {
    window.location.replace("login.html");
    return null;
  }
  return renewed.data.session;
}
async function managerSignOut() {
  await client.auth.signOut();
  window.location.replace("login.html");
}

async function managerPasskeySignIn() { return client.auth.signInWithPasskey(); }
async function managerRegisterPasskey() { return client.auth.registerPasskey(); }
async function managerListPasskeys() { return client.auth.passkey.list(); }
