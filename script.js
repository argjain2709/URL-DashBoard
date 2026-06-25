// Define all environments and their URLs
const ENVIRONMENTS = {
    "ARG": {
      "CI Panel": "http://10.206.6.63:112/appScale4495.aspx",
      "CM Panel": "http://10.206.6.63:604/Pages/Login.aspx",
      "CMS Panel": "http://10.206.6.63:605/Login.aspx?id=expired",
      "SS": "http://10.206.6.63:606/Logout.aspx",
      "Web API": "http://10.206.6.63:999/swagger/index.html",
      "ACS Web API": "http://10.206.6.63:610/api/swagger/index.html",
      "Middleware": "http://localhost:83/api/swagger/index.html",
      "Coreauthenticator": "http://localhost:82/CoreCardServices/CoreCardServices.svc/TokenManagement/swagger/index.html",
      "Genrics": "http://10.206.6.63:112/argjGenericService.aspx",
      "Key tool": "http://10.206.6.63:998/"
    },
    "HARSH": {
      "CI": "http://hkushwaha/appScale4495.aspx",
      "CMS": "http://10.206.6.62:93/Login.aspx",
      "CM": "http://10.206.6.62:92/Pages/Login.aspx",
      "SOAP": "http://10.206.6.62:89/CoreCardServices.svc/basic",
      "Swagger": "http://10.206.6.62:98/swagger/index.html",
      "SS": "http://10.206.6.62:94/Login.aspx"
    },
    "JYOTI": {
      "CI": "http://jpatil/appScale4495.aspx",
      "CM": "http://10.206.6.146:452/pages/login.aspx",
      "CMS": "http://10.206.6.146:660/CMS/home.aspx",
      "SS": "http://10.206.6.146:981/Login.aspx",
      "Web API": "http://10.206.6.146:132/swagger/index.html#"
    },
    "IDC TEST": {
      "CI": "https://cctppglobalAPP.corecardindia.com",
      "CM": "https://10.143.20.32/Pages/CardMgmtCardSearch_Result.aspx",
      "Self Service": "https://cctppglobalAAESelfService.corecardindia.com",
      "CMS": "https://10.143.20.35/CMS/home.aspx",
      "Support": "https://cctppglobalSupportServices.corecardindia.com",
      "API": "https://cctppglobalAPICoreCardServices.corecardindia.com",
      "Web API": "https://cctppglobalcorewebapi.corecardindia.com/swagger/index.html"
    },
    "IDC STAGE": {
     "CI": "https://stgcoreissue.corecardindia.com", 
      "CM": "https://STGppglobalAdmin.corecardindia.com",
      "CMS": "https://STGppglobalSupportServices.corecardindia.com",
      "API": "https://STGppglobalAPICoreCardServices.corecardindia.com",
      "Self Service": "https://STGppglobalAAESelfService.corecardindia.com/Login.aspx",
      "Web API": "https://stgppglobalcorewebapi.corecardindia.com/swagger/index.html"
    }
  };
  
  // Populate dropdown
  const dropdown = document.getElementById('envDropdown');
  Object.keys(ENVIRONMENTS).forEach(env => {
    const option = document.createElement('option');
    option.value = env;
    option.textContent = env;
    dropdown.appendChild(option);
  });
  
  // Display links
  const linksContainer = document.getElementById('linksContainer');
  
  function renderLinks(envName) {
    linksContainer.innerHTML = '';
    const links = ENVIRONMENTS[envName];
  
    for (const [name, url] of Object.entries(links)) {
      const card = document.createElement('div');
      card.className = 'card';
  
      const title = document.createElement('h3');
      title.textContent = name;
  
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.textContent = "Open Link";
  
      card.appendChild(title);
      card.appendChild(link);
      linksContainer.appendChild(card);
    }
  }
  
  // Default environment
  renderLinks('ARG');
  dropdown.value = 'ARG';
  
  // Handle change
  dropdown.addEventListener('change', () => renderLinks(dropdown.value));
  
