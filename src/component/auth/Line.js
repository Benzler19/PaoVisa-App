import React, { useEffect, useState } from "react";
import liff from "@line/liff";
import { AuthConsumer } from "../../role-access/authContext";

const Line = () => {
  const [line, setLine] = useState({
    user_line: "",
  });
  useEffect(() => {
    const initLiff = async () => {
      try {
        await liff.init({ liffId: "2000650758-3gOj5wMZ" });
        if (liff.isLoggedIn()) {
          await signInWithLine();
        }
      } catch (err) {
        console.log(err);
      }
    };
    initLiff();
  }, []);

  const signInWithLine = async () => {
    // await liff.init({ liffId: "2000650758-3gOj5wMZ" });
    try {
      if (!liff.isLoggedIn()) {
        await liff.login();
      }
      const profile = await liff.getProfile();
      let user_line = profile.userId;
      setLine({ user_line });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <AuthConsumer>
      {({ _handleLoginLine }) => {
      
          // Call _handleLoginLine when user_line is available
          _handleLoginLine(line);
        
      }}
      </AuthConsumer>
    </>
  );
};

export default Line;
