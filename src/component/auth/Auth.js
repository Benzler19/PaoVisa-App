import React, { Component } from "react";
import Swal from "sweetalert2";
import jwt_decode from "jwt-decode";
import { AuthProvider } from "../../role-access/authContext";
import Authoring from "./Authoring";
import { AuthenModel, LineModel } from "../../models";
import { token } from "../../config/access-token";

const authen_model = new AuthenModel();
const line_model = new LineModel();

class Auth extends Component {
  state = {
    authcertifying: true,
    // authcertifying2: true,
    authenticated: false,
    permissions: [],
    user: {},
  };
  componentDidMount() {
    this._initiateAuthentication();
    // this._initiateAuthenticationLine();
  }

  // _checkLogin = async ({ user_name, user_password, user_line }) => {
  //  console.log('user_login', user_name, user_password, user_line)
  //   if (user_name && user_password) {
  //     console.log('user', user_name, user_password)
  //     const res_login = await authen_model.login({ user_name, user_password });
  //     const { code, error_message, message } = res_login;
  //     if (code === 500) {
  //       this.setState({ authcertifying: false }, () => {
  //         Swal.fire({
  //           title: "ไม่สามารถล็อคอินได้ !",
  //           text: "โปรดตรวจสอบชื่อผู้ใช้และรหัสผ่านของคุณ",
  //           icon: "error",
  //         });
  //       });
  //     } else if (res_login.length === 0) {
  //       this.setState({ authcertifying: false }, () => {
  //         Swal.fire({
  //           title: "ไม่สามารถล็อคอินได้ !",
  //           text: "โปรดตรวจสอบชื่อผู้ใช้และรหัสผ่านของคุณ",
  //           icon: "warning",
  //         });
  //       });
  //     } else {
  //       try {
  //         localStorage.setItem("x-access-token", res_login.access_token);
  //         localStorage.setItem("session-user", JSON.stringify(res_login));
  //         localStorage.setItem("p", user_password);

  //         token["x-access-token"] = res_login.access_token;
  //         // const { permissions } = jwt_decode(res_login.permissions_token);
  //         this.setState({
  //           authcertifying: false,
  //           authenticated: true,
  //           // permissions: permissions || [],
  //           user: res_login,
  //         });
  //       } catch (e) {
  //         this.setState(
  //           {
  //             authcertifying: false,
  //           },
  //           () => {
  //             console.log("_checkLogin ", e);
  //           }
  //         );
  //       }
  //     }
  //   } else if(user_line) {
  //     console.log("user_line2", user_line, user_name);
  //     const res_login_line = await line_model.login({ user_line });
  //     console.log('res_login_line', res_login_line)
  //     const { code, error_message, message } = res_login_line;
  //     if (code === 500) {
  //       this.setState({ authcertifying: false }, () => {
  //         Swal.fire({
  //           title: "ไม่สามารถล็อคอินได้ !",
  //           text: "โปรดตรวจสอบชื่อผู้ใช้และรหัสผ่านของคุณ",
  //           icon: "error",
  //         });
  //       });
  //     } else if (res_login_line.length === 0) {
  //       this.setState({ authcertifying: false }, () => {
  //         Swal.fire({
  //           title: "ไม่สามารถล็อคอินได้ !",
  //           text: "โปรดเพิ่มบัญชีไลน์ให้กับบัญชีผู้ใช้คุณ",
  //           icon: "warning",
  //         });
  //       });
  //     } else {
  //       try {
  //         localStorage.setItem("x-access-token", res_login_line.access_token);
  //         localStorage.setItem("session-user", JSON.stringify(res_login_line));
  //         localStorage.setItem("p", res_login_line.user_password);

  //         token["x-access-token"] = res_login_line.access_token;
  //         // const { permissions } = jwt_decode(res_login.permissions_token);
  //         this.setState({
  //           authcertifying: false,
  //           authenticated: true,
  //           // permissions: permissions || [],
  //           user: res_login_line,
  //         });
  //       } catch (e) {
  //         this.setState(
  //           {
  //             authcertifying: false,
  //           },
  //           () => {
  //             console.log("_checkLoginLine ", e);
  //           }
  //         );
  //       }
  //     }
  //   } else {
  //     console.log("error")
  //      }
  // };

  _checkLogin = async ({ user_name, user_password, user_line }) => {
    const res_login = await authen_model.loginWithSocial({ user_name, user_password, user_line });
    console.log(res_login);
    const { code, error_message, message } = res_login;
    console.log('code', code)
    if (code === 500 && res_login.user_line == "") {
      this.setState({ authcertifying: false }, () => {
        Swal.fire({
          title: "ไม่สามารถล็อคอินได้ !",
          text: "โปรดตรวจสอบชื่อผู้ใช้และรหัสผ่านของคุณ",
          icon: "error",
        });
      });
    } else if (res_login.length === 0) {
      this.setState({ authcertifying: false }, () => {
        Swal.fire({
          title: "ไม่สามารถล็อคอินได้ !",
          text: "โปรดตรวจสอบชื่อผู้ใช้และรหัสผ่านของคุณ",
          icon: "warning",
        });
      });
    } else if (code === 500 && res_login.user_line != ""){
      this.setState({ authcertifying: false }, () => {
        Swal.fire({
          title: "ไม่สามารถล็อคอินได้ !",
          text: "โปรดเพิ่มบัญชีไลน์ให้กับบัญชีผู้ใช้คุณ",
          icon: "warning",
        });
      });
     } else {
      try {
        localStorage.setItem("x-access-token", res_login.access_token);
        localStorage.setItem("session-user", JSON.stringify(res_login));
        localStorage.setItem("p", res_login.user_password);

        token["x-access-token"] = res_login.access_token;
        // const { permissions } = jwt_decode(res_login.permissions_token);
        this.setState({
          authcertifying: false,
          authenticated: true,
          // permissions: permissions || [],
          user: res_login,
        });
      } catch (e) {
        this.setState(
          {
            authcertifying: false,
          },
          () => {
            console.log("_checkLogin ", e);
          }
        );
      }
    }
  };

  _initiateAuthentication = () => {
    try {
      const serialized = localStorage.getItem("session-user");
      const user_password = localStorage.getItem("p");
      console.log("serialized", serialized);
      if (serialized) {
        const { user_name, user_id} = JSON.parse(serialized);
        console.log('serialized', JSON.parse(serialized))
        const user_line = user_id;
        this._checkLogin({ user_name, user_password, user_line });
      } else {
        this.setState({ authcertifying: false });
      }
    } catch (e) {
      this.setState(
        {
          authcertifying: false,
        },
        () => {
          localStorage.clear();

          console.log("_initiateAuthentication ", e);
        }
      );
    }
  };

  // _initiateAuthenticationLine = () => {
  //   try {
  //     const serialized = localStorage.getItem("session-user");
  //     const user_password = localStorage.getItem("p");
  //     // console.log('serialized', serialized)
  //     if (serialized) {
  //       const { user_line } = JSON.parse(serialized);
  //       this._checkLoginLine({ user_line });
  //     } else {
  //       this.setState({ authcertifying: false });
  //     }
  //   } catch (e) {
  //     this.setState(
  //       {
  //         authcertifying: false,
  //       },
  //       () => {
  //         localStorage.clear();

  //         console.log("_initiateAuthentication ", e);
  //       }
  //     );
  //   }
  // };

  _handleLogin = (data) => {
    console.log('datauser', data)
    !this.state.authcertifying &&
      this.setState({ authcertifying: true }, () => this._checkLogin(data));
  };

  _handleLoginLine = (data) => {
    console.log('dataline', data)
    !this.state.authcertifying &&
      this.setState({ authcertifying: true }, () => this._checkLogin(data));
  };

  _handleLogout = () => {
    try {
      localStorage.clear();
      window.location.reload();
    } catch (e) {
      console.log("_handleLogout ", e);
    }
  };

  render() {
    return (
      <AuthProvider
        value={{
          ...this.state,
          _handleLogin: this._handleLogin,
          _handleLoginLine: this._handleLoginLine,
          _handleLogout: this._handleLogout,
          _initiateAuthentication: this._initiateAuthentication,
        }}
      >
        {this.state.authcertifying ? <Authoring /> : this.props.children}
      </AuthProvider>
    );
  }
}

export default Auth;
