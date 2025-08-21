import React from "react";
import "./topbar.css";

import { useDispatch, useSelector } from "react-redux";
import { _loginUserByEmail, _logoutUser,_clearProduct,_clearProductDB2 } from "../../redux/apiCalls";
import { useNavigate } from "react-router-dom";

const Topbar = () => {
  const ASSETS = `${process.env.REACT_APP_BASE_URL_AWS}`;
  const ADMIN = process.env.REACT_APP_ASSETS_ADMIN;
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.user.currentUser);
  const user = useSelector((state) =>
    state.user.users.find((o) => o.id === userId)
  );
  const navigate = useNavigate();
  const handleLogout = (e) => {
    e.preventDefault();
    _logoutUser(dispatch);
    _clearProduct(dispatch);
    _clearProductDB2(dispatch);
    navigate("/admin/login");
  };

  return (
    <div className="topbar">
      <div className="topbarWrapper">
        <div className="topLeft" >
           <img width={70} height={70} src={ADMIN + "/adminlogo.png"} alt=""/>
         <span className="logo" style={{ fontSize: 20 }}>
            OnlyMyAdmin
          </span>
        </div>
        <div className="topRight">
          <div
            onClick={handleLogout}
            style={{
              padding: 10,
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <span style={{ color: "white", fontSize: 20 }}>
              {userId?.username}
            </span>
            <img src={`${ASSETS}/${userId?.imgName}`} alt="" className="topAvatar" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
