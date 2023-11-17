import React, { useEffect } from "react";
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
import { LineModel } from "../../models";
const line_model = new LineModel();

const SocialAuth = () => {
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

  const signInWithLine = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" })
    let userProfile = ''
    try {
      if(liff.isLoggedIn()) {
        liff.getProfile().then(profile => {
          userProfile = profile.userId;
            // this.setState(
            //   {
            //     userProfile,
            //   })
        }).catch(
          err => console.error(err)
        );
        const login = line_model.login(userProfile);
        console.log('login', login)
      } else {
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
  };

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
        <IconButton
          sx={{
            border: "2px solid #ccc",
            borderRadius: "5px",
            padding: "0.5675rem",
            flex: 1,
          }}
          onClick={signInWithLine}
        >
          <Icon
            icon="mingcute:line-app-fill"
            color="#00b900"
            width={22}
            height={22}
          />
        </IconButton>
      </Stack>
    </>
  );
};

export default SocialAuth;
