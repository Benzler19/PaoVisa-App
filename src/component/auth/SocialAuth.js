import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { Stack, IconButton } from "@mui/material";
import { authentication } from "../../config/firebase";
import {
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
} from "firebase/auth";
import liff from "@line/liff";
import { AuthConsumer } from "../../role-access/authContext";

const SocialAuth = () => {
  const [line, setLine] = useState({
    user_line: "",
  });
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
        // if(liff.isLoggedIn){
        await signInWithLine()
        // }
        // if (liff.isLoggedIn()) {
        //   const profile = await liff.getProfile();
        //   let user_line = profile.userId;
        //   setLine({ user_line });
        //   console.log('line', line)
        // } else {
        //   liff.login();
        // }
      } catch (err) {
        console.log(err);
      }
    };
    initLiff();
  }, []);

  const signInWithLine = async () => {
    // await liff.init({ liffId: "2000650758-3gOj5wMZ" });
    try {
      if (liff.isLoggedIn()) {
        const profile = await liff.getProfile();
        let user_line = profile.userId;
        // console.log("user_line", user_line);
        // lineObject = {
        //   user_line,
        // };
        // setLine(user_line);
        setLine({ user_line });
        // console.log('line login', line)
        // setLine((prevLine) => ({
        //   ...prevLine,
        //   user_line,
        // }));
      } else {
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
  };
  console.log('line', line)

  return (
    <>
      <Stack direction="row" spacing={2}>
        <IconButton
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
        </IconButton>
        <AuthConsumer>
          {({ _handleLoginLine }) => (
            <IconButton
              type="submit"
              sx={{
                border: "2px solid #ccc",
                borderRadius: "5px",
                padding: "0.5675rem",
                flex: 1,
              }}
              // onClick={() => {
              //   signInWithLine().then(() => {
              //     _handleLogin(line);
              //   });
              // }}
              onClick={() => {
                signInWithLine();
                _handleLoginLine(line);
              }}
              // onClick={() => {
              //   signInWithLine().then(() => {
              //     // Now you can access the updated state if needed
              //     console.log("Updated line state:", line);

              //     // Call _handleLogin or any other logic that uses the updated state
              //     _handleLogin(line);
              //   });
              // }}
            >
              <Icon
                icon="mingcute:line-app-fill"
                color="#00b900"
                width={22}
                height={22}
              />
            </IconButton>
          )}
        </AuthConsumer>
      </Stack>
    </>
  );
};
export default SocialAuth;
