export function getLegacyRedirect(hash) {
  if (/^#\/?youth\/?$/.test(hash)) return "/youth";
  if (/^#\/?(falcons|qudwa)\/?$/.test(hash)) return "/";

  const homeSection = hash.match(/^#\/home\/([\w-]+)$/);
  return homeSection ? "/#" + homeSection[1] : null;
}
