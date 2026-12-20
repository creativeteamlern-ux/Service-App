// Public demo credentials only. Not a security boundary.
const DemoAuth = (() => {
 const accounts={Customer:{id:'0000000001',password:'CustomerDemo123!',page:'index.html'},Employee:{id:'EMP-DEMO-01',password:'EmployeeDemo123!',page:'employee.html'},Admin:{id:'ADM-DEMO-01',password:'AdminDemo123!',page:'admin.html'}};
 const key='service-demo-role-v12';
 function login(role,id,password){const a=accounts[role];if(!a||a.id!==id.trim()||a.password!==password)return false;sessionStorage.setItem(key,role);location.replace(a.page);return true;}
 function requireRole(role){const current=sessionStorage.getItem(key);if(current!==role){location.replace('login.html');return false;}return true;}
 function logout(){sessionStorage.removeItem(key);location.replace('login.html');}
 function credentials(role){const a=accounts[role];return a?{id:a.id,password:a.password}:null;}
 return {login,requireRole,logout,credentials};
})();
