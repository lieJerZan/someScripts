const hasShowConsoleType: Boolean = window.location.href.includes('&showVconsole');
if (!hasShowConsoleType) {
  window.location.href = `${window.location.href}&showVconsole`;
}
