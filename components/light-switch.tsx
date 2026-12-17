// The site is dark until this switch is on. The colours follow the checkbox
// through `:has()` in app/globals.css, so it works without script; the script
// only remembers the choice. It runs as the page is read, right after the
// checkbox, so a remembered light page is not painted dark first.
const REMEMBER = `(function(){var s=document.getElementById('lights');try{s.checked=localStorage.getItem('lights')==='on'}catch(e){}s.addEventListener('change',function(){try{localStorage.setItem('lights',s.checked?'on':'off')}catch(e){}})})()`;

export function LightSwitch() {
  return (
    <label className="rk-switch">
      <span className="rk-switch-text">LIGHTS</span>
      {/* autoComplete off: a restored form state must not override the memory. */}
      <input type="checkbox" role="switch" id="lights" autoComplete="off" />
      <span className="rk-track" aria-hidden="true" />
      <script dangerouslySetInnerHTML={{ __html: REMEMBER }} />
    </label>
  );
}
