import "../CSS/Login.css";

export default function Login() {
  return (
    <div className="container">
      <div className="col1">
        <h1>
          WayPoint <span>Navigator</span>
        </h1>
        <p>
          Access your atmospheric maps and editorial journals. The world,
          redefined through digital clarity and intentional design.
        </p>
        <div className="card">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5VXXO8s1LCP3OG-D26iI6i80vqagFHptfNtGkqkTvYBj5G8U-OQhrIsNcst-bux567NX7peej3WIWR9_9xX0TbW5jfQQ3VQ3feYm1SDFipn5xpzLCIq3HscrEGCahI9HgjTS47Re8FphjVKWaPJPhw7J6uTAFB3fD2jyiMzSHC_Ob280P_aBdzP1R9gwbI_tB9btZ6XGHrRxgiNInw0IsZeBIRLK4lGWKK_g9C_Jy4UPtdgD0tzYICOo70U4rl95ufgpx1CnANjsK"
            alt="map"
          />
        </div>
      </div>
      <div className="col2">
        <div className="loginCard">
          <div className="text">
            <h1>
              Welcome <span>Back</span>
            </h1>
            <p>Please enter your details to continue your journey</p>
          </div>
          <div className="info">
            <label>EMAILADDRESS</label>
            <input type="email" placeholder="Enter your email" />
            <label>PASSWORD</label>
            <input type="password" placeholder="Enter your password" />
          </div>
          <button className="login">Login</button>
        </div>
      </div>
    </div>
  );
}
