function Navbar() {
    
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
      <div className="container">
        <a className="navbar-brand fw-bold text-primary" href="#">LOGO</a>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item"><a className="nav-link fw-medium text-primary" href="#">Home</a></li>
            <li className="nav-item"><a className="nav-link fw-medium" href="#">About us</a></li>
            <li className="nav-item"><a className="nav-link fw-medium" href="#">Services</a></li>
            <li className="nav-item"><a className="nav-link fw-medium" href="#">Blog</a></li>
          </ul>
          <a className="btn btn-primary rounded-2 ms-lg-3 px-4">Contact us</a>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;