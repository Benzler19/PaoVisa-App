import React, { useEffect, useState, useContext } from "react";
import { Icon } from "@iconify/react";
import { Stack, IconButton } from "@mui/material";
import { authentication } from "../../config/firebase";
import {
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
} from "firebase/auth";
import liff from "@line/liff";
// import { AuthConsumer } from "../../role-access/authContext";
import AuthContext from "../../role-access/authContext";

const SocialAuth = () => {
  const [line, setLine] = useState({
    user_line: "",
  });
  const authContext = useContext(AuthContext);
  const signInWithGoogle = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(authentication, provider)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const signInWithFacebook = () => {
    const provider = new FacebookAuthProvider();
    signInWithPopup(authentication, provider)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    const initLiff = async () => {
      await liff.init({ liffId: "2000650758-3gOj5wMZ" });
      try {
        if (liff.isLoggedIn()) {
          await signInWithLine();
        }
        if (line.user_line) {
          authContext._handleLoginLine({
            user_line: line.user_line,
          });

        
           
        }
        setLine({ user_line: "" });
      } catch (err) {
        console.log(err);
      }
    };
    initLiff();
  }, [line.user_line]);

  const signInWithLine = async () => {
    try {
      if (!liff.isLoggedIn()) {
        liff.login();
        return false;
      }
      const profile = await liff.getProfile();
      let user_line = profile.userId;
      setLine({ user_line });
    } catch (err) {
      console.log(err);
    }
  };

  // console.log("line", line);

  return (
    <>
      <Stack direction="row" spacing={2}>
        {/* <IconButton
          sx={{
            border: "2px solid #ccc",
            borderRadius: "5px",
            padding: "0.5675rem",
            flex: 1,
          }}
          onClick={signInWithGoogle}
        >
          <Icon icon="eva:google-fill" color="#DF3E30" width={22} height={22} />
        </IconButton>
        <IconButton
          sx={{
            border: "2px solid #ccc",
            borderRadius: "5px",
            padding: "0.5675rem",
            flex: 1,
          }}
          onClick={signInWithFacebook}
        >
          <Icon
            icon="eva:facebook-fill"
            color="#1877F2"
            width={22}
            height={22}
          />
        </IconButton> */}

        {/* <AuthConsumer>
          {({ _handleLoginLine }) => (
            <> */}
        <IconButton
          type="submit"
          sx={{
            border: "2px solid #ccc",
            borderRadius: "5px",
            padding: "0.5675rem",
            flex: 1,
          }}
          onClick={() => {
            // handleLoginLine()
            // if (line.user_line != "") {
            //     _handleLoginLine({ user_line: line.user_line });

            // } else {
            signInWithLine();
            // }
          }}
        >
          <Icon
            icon="mingcute:line-app-fill"
            color="#00b900"
            width={22}
            height={22}
          />
        </IconButton>
        {/* </>
          )}
        </AuthConsumer> */}
      </Stack>
    </>
  );
};
export default SocialAuth;
