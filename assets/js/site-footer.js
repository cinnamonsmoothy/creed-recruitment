document.querySelectorAll('[data-site-footer]').forEach(function (footer) {
  const root = footer.dataset.root || '';

  if (!document.querySelector('link[data-site-footer-styles]')) {
    const styles = document.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = root + 'assets/css/site-footer.css?v=23';
    styles.dataset.siteFooterStyles = '';
    document.head.appendChild(styles);
  }

  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="footer-brand" href="${root}index.html" aria-label="Creed home"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 260" width="220" height="60" aria-hidden="true" focusable="false"><g transform="translate(45 52.75) scale(1.03)"><g class="footer-logo-monogram"><path class="creed-main-piece" d="M128.03 21.97 A75 75 0 1 0 128.03 128.03 L105.41 105.41 A43 43 0 1 1 105.41 44.59 Z" fill="#D9C9EF"/><g class="footer-logo-piece" transform="translate(26 0)"><path d="M128.03 21.97 A75 75 0 0 1 128.03 128.03 L105.41 105.41 A43 43 0 0 0 105.41 44.59 Z" fill="#806397"/></g></g></g><g fill="#F8F5FC" transform="translate(270 146.2) scale(0.06567413385278977 -0.06046511627906977) translate(-84 20)"><path transform="translate(0 0)" d="M774 -20Q448 -20 266.0 157.5Q84 335 84 655Q84 1001 259.0 1178.5Q434 1356 778 1356Q987 1356 1227 1305L1233 1012H1167L1137 1186Q1067 1229 974.5 1252.5Q882 1276 786 1276Q529 1276 411.0 1125.0Q293 974 293 657Q293 365 416.5 211.0Q540 57 776 57Q890 57 991.0 84.5Q1092 112 1151 158L1188 358H1253L1247 43Q1027 -20 774 -20Z"/><path transform="translate(1526 0)" d="M424 588V80L627 53V0H72V53L231 80V1262L59 1288V1341H638Q890 1341 1010.0 1256.0Q1130 1171 1130 983Q1130 849 1057.0 751.5Q984 654 855 616L1218 80L1363 53V0H1042L665 588ZM931 969Q931 1122 856.5 1186.5Q782 1251 595 1251H424V678H601Q780 678 855.5 744.5Q931 811 931 969Z"/><path transform="translate(3052 0)" d="M59 53 231 80V1262L59 1288V1341H1065V1020H999L967 1237Q855 1251 643 1251H424V727H786L817 887H881V475H817L786 637H424V90H688Q946 90 1026 106L1083 354H1149L1130 0H59Z"/><path transform="translate(4463 0)" d="M59 53 231 80V1262L59 1288V1341H1065V1020H999L967 1237Q855 1251 643 1251H424V727H786L817 887H881V475H817L786 637H424V90H688Q946 90 1026 106L1083 354H1149L1130 0H59Z"/><path transform="translate(5874 0)" d="M1188 680Q1188 961 1036.5 1106.0Q885 1251 604 1251H424V94Q544 86 709 86Q955 86 1071.5 231.0Q1188 376 1188 680ZM668 1341Q1039 1341 1218.0 1175.5Q1397 1010 1397 678Q1397 342 1224.5 169.0Q1052 -4 709 -4L231 0H59V53L231 80V1262L59 1288V1341Z"/></g><g fill="#D9C9EF" transform="translate(331.36 189.10000000000002) scale(0.018297448792498297 -0.014344827586206896) translate(-168 20)"><path transform="translate(0 0)" d="M1164 0 798 585H359V0H168V1409H831Q1069 1409 1198.5 1302.5Q1328 1196 1328 1006Q1328 849 1236.5 742.0Q1145 635 984 607L1384 0ZM1136 1004Q1136 1127 1052.5 1191.5Q969 1256 812 1256H359V736H820Q971 736 1053.5 806.5Q1136 877 1136 1004Z"/><path transform="translate(1919 0)" d="M168 0V1409H1237V1253H359V801H1177V647H359V156H1278V0Z"/><path transform="translate(3725 0)" d="M792 1274Q558 1274 428.0 1123.5Q298 973 298 711Q298 452 433.5 294.5Q569 137 800 137Q1096 137 1245 430L1401 352Q1314 170 1156.5 75.0Q999 -20 791 -20Q578 -20 422.5 68.5Q267 157 185.5 321.5Q104 486 104 711Q104 1048 286.0 1239.0Q468 1430 790 1430Q1015 1430 1166.0 1342.0Q1317 1254 1388 1081L1207 1021Q1158 1144 1049.5 1209.0Q941 1274 792 1274Z"/><path transform="translate(5644 0)" d="M1164 0 798 585H359V0H168V1409H831Q1069 1409 1198.5 1302.5Q1328 1196 1328 1006Q1328 849 1236.5 742.0Q1145 635 984 607L1384 0ZM1136 1004Q1136 1127 1052.5 1191.5Q969 1256 812 1256H359V736H820Q971 736 1053.5 806.5Q1136 877 1136 1004Z"/><path transform="translate(7563 0)" d="M731 -20Q558 -20 429.0 43.0Q300 106 229.0 226.0Q158 346 158 512V1409H349V528Q349 335 447.0 235.0Q545 135 730 135Q920 135 1025.5 238.5Q1131 342 1131 541V1409H1321V530Q1321 359 1248.5 235.0Q1176 111 1043.5 45.5Q911 -20 731 -20Z"/><path transform="translate(9482 0)" d="M189 0V1409H380V0Z"/><path transform="translate(10491 0)" d="M720 1253V0H530V1253H46V1409H1204V1253Z"/><path transform="translate(12182 0)" d="M1366 0V940Q1366 1096 1375 1240Q1326 1061 1287 960L923 0H789L420 960L364 1130L331 1240L334 1129L338 940V0H168V1409H419L794 432Q814 373 832.5 305.5Q851 238 857 208Q865 248 890.5 329.5Q916 411 925 432L1293 1409H1538V0Z"/><path transform="translate(14328 0)" d="M168 0V1409H1237V1253H359V801H1177V647H359V156H1278V0Z"/><path transform="translate(16134 0)" d="M1082 0 328 1200 333 1103 338 936V0H168V1409H390L1152 201Q1140 397 1140 485V1409H1312V0Z"/><path transform="translate(18053 0)" d="M720 1253V0H530V1253H46V1409H1204V1253Z"/></g></svg></a>
          <p>Healthcare, hospitality, cleaning and construction recruitment. New people for your team. New possibilities for your career.</p>
          <div class="footer-company">
            <strong>CREED RECRUITMENT</strong>


          </div>
        </div>
        <div>
          <h4>Recruitment sectors</h4>

          <a href="${root}sectors/construction/index.html">Construction</a>

          <a href="${root}sectors/healthcare/index.html">Healthcare</a>

          <a href="${root}sectors/hospitality/index.html">Hospitality</a>
              <a href="${root}sectors/cleaning/index.html">Cleaning</a>

        </div>
        <div>
          <h4>Explore</h4>
          <a href="${root}about/index.html">About Us</a>
          <a href="${root}vacancies/index.html">Vacancies</a>
          <a href="${root}index.html#employers">Employers</a>
          <a href="${root}index.html#candidates">Candidates</a>
        </div>
        <div>
          <h4>Useful links</h4>
          <a href="${root}index.html#contact">Request Staff</a>
          <a href="${root}index.html#contact">Contact Us</a>
          <a href="${root}privacy/index.html">Candidate privacy notice</a>
          <a href="${root}index.html#contact" data-contact="email">Email to be confirmed</a>
          <a href="${root}index.html#contact" data-contact="phone">Telephone to be confirmed</a>
          <a href="${root}index.html#contact" data-contact="whatsapp">WhatsApp us</a>
        </div>
      </div>
      <div class="copyright"><span>© <span id="year" data-footer-year></span> Creed Recruitment. All rights reserved.</span><a class="design-credit" href="https://sitehoney.co.uk" target="_blank" rel="noopener noreferrer">Made with <span aria-label="love">❤️</span> by <strong>sitehoney</strong></a></div>
    </div>`;

  window.CreedConfigureContacts?.(footer);
  footer.querySelector('[data-footer-year]').textContent = new Date().getFullYear();
  const logo = footer.querySelector('.footer-brand > svg');
  const bounds = logo.getBBox();
  if (bounds.width > 0 && bounds.height > 0) {
    logo.setAttribute('viewBox', [bounds.x, bounds.y, bounds.width, bounds.height].map(value => value.toFixed(3)).join(' '));
    logo.setAttribute('preserveAspectRatio', 'xMinYMin meet');
    logo.removeAttribute('width');
    logo.removeAttribute('height');
  }

});
