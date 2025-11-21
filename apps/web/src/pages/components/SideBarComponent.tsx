import React from "react";

interface SidebarProps {
  children?: React.ReactNode;
}

const Sidebar: React.FC<SidebarProps> = ({children}) => {
  return (
    <div className="sideBar">
      <div
        className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark h-100"
        style={{ width: "280px" }}
      >
        <a
          href="/"
          className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
        >
          <svg className="bi pe-none me-2" width="40" height="32" aria-hidden="true">
            <use xlinkHref="#bootstrap"></use>
          </svg>
          <span className="fs-4">Sidebar</span>
        </a>

        <hr />

        <ul className="nav nav-pills flex-column mb-auto">
          <li>
            <a href="/dashboard" className="nav-link text-white">
              <span className="material-symbols-outlined">
                analytics
              </span>
              Dashboard
            </a>
          </li>

          <li>
            <a href="/crear-expediente" className="nav-link text-white">
              <span className="material-symbols-outlined">
              forms_add_on
              </span>
              Crear Expediente
            </a>
          </li>

          <li>
            <a href="/expedientes" className="nav-link text-white">
              <span className="material-symbols-outlined">
              table
              </span>
              Expedientes
            </a>
          </li>
          
        </ul>

        <hr />
      </div>
      <div className="container-fluid overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

export default Sidebar;
