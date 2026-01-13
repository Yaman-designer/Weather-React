import "./App.css";

// mui theming
import { ThemeProvider, createTheme } from "@mui/material/styles";

// useEffect and useState
import { useEffect, useState } from "react";

// mui components
import * as React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";

//Extaernal libraries
import axios from "axios";
import moment from "moment";
import "moment/locale/ar";
import { useTranslation } from "react-i18next";

const theme = createTheme({
  typography: {
    fontFamily: "Rubik",
  },
});

let CancelAxios = null;
function App() {
  // State and useEffect hooks
  const { t, i18n } = useTranslation();
  const [date, setDate] = useState("");
  const [temp, setTemp] = useState({
    tempnumber: "--",
    Description: "",
    minTemp: "--",
    maxTemp: "--",
    icon: "",
    city: "",
  });
  const [language, setLanguage] = useState("ar");

  useEffect(() => {
    i18n.changeLanguage(language);
    moment.locale(language);

    setDate(moment().subtract(10, "days").calendar());
  }, [language]);

  useEffect(() => {
    // Date and time using moment.js
    setDate(moment().subtract(10, "days").calendar());
    // Example API call using axios
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=37.8713&lon=32.4846&units=metric&appid=c47ee4eeddd15e514ff0e5c37224e951",
        {
          cancelToken: new axios.CancelToken((c) => (CancelAxios = c)),
        }
      )
      .then((response) => {
        console.log("API Response:", response.data);
        // Extract relevant data from the response
        const temperature = Math.round(response.data.main.temp);
        const desicription = response.data.weather[0].description;
        const minTemp = Math.round(response.data.main.temp_min);
        const maxTemp = Math.round(response.data.main.temp_max);
        const iconCode = response.data.weather[0].icon;
        const iconUrl = `http://openweathermap.org/img/wn/${iconCode}.png`;
        const cityName = response.data.name;
        setTemp({
          tempnumber: temperature,
          Description: desicription,
          minTemp: minTemp,
          maxTemp: maxTemp,
          icon: iconUrl,
          city: cityName,
        });
      })
      .catch((error) => {
        console.error("Error:", error);
      });

    return () => {
      if (CancelAxios) {
        CancelAxios();
      }
    };
  }, []);

  // Translate button handler
  function handleTranslatebutton() {
    if (language === "en") {
      setLanguage("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    } else {
      setLanguage("en");
      i18n.changeLanguage("en");
      moment.locale("en");
      // Date and time using moment.js
      setDate(moment().subtract(10, "days").calendar());
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <Card
          dir={language === "en" ? "rtl" : "ltr"}
          sx={{
            backgroundColor: "#2580d4",
            borderRadius: 10,
            minWidth: 400,
            position: "relative",
            overflow: "visible",
            pt: 14,
            p: 4,
            pr: 5,
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
          }}
        >
          {/* IMAGE OUTSIDE CARD */}
          <Box
            component="img"
            src="/Untitled design.png"
            alt="weather"
            sx={
              language === "en"
                ? {
                    width: 300,
                    position: "absolute",
                    top: -70,
                    left: "75%",
                    transform: "translateX(-50%)",
                    zIndex: 10,
                  }
                : {
                    width: 300,
                    position: "absolute",
                    top: -70,
                    left: "25%",
                    transform: "translateX(-50%)",
                    zIndex: 10,
                  }
            }
          />

          {/* CONTENT INSIDE CARD */}
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexDirection: "column",
            }}
          >
            {/* TEMP  & DETAILS */}
            <Typography
              sx={{
                color: "#fff",
                fontSize: "64px",
                fontWeight: "400",
                lineHeight: 1,
              }}
            >
              {new Intl.NumberFormat(language).format(temp.tempnumber)}°C
            </Typography>
            <Box
              sx={{
                mt: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                alignItems: "flex-end",
              }}
            >
              <Typography
                sx={{ color: "#EAF1FF", fontSize: 20, fontWeight: "600" }}
              >
                {t(temp.Description)}
              </Typography>
              <Box sx={{ mt: 2, display: "flex", flexDirection: "row" }}>
                <Typography sx={{ color: "#EAF1FF", fontSize: 14 }}>
                  {temp.minTemp}° {t("min")}
                </Typography>

                <Typography sx={{ color: "#EAF1FF", fontSize: 14, ml: 2 }}>
                  {temp.maxTemp}° {t("max")}
                </Typography>
              </Box>
            </Box>
          </Box>
          {/*==== TEMP  & DETAILS ===*/}
          <Divider
            variant="fullWidth"
            sx={{ backgroundColor: "white", mt: 2 }}
          />

          {/* City and date */}
          <Box
            sx={{
              mt: 2,
              display: "flex",
              flexDirection: "row-reverse",
              alignItems: "end",
              justifyContent: "flex-start",
            }}
          >
            {/* Icon */}
            <img src={temp.icon} />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{ color: "#fff", fontSize: 24, fontWeight: "700" }}
              >
                {t("konya")}
              </Typography>
            </Box>
            <Typography sx={{ color: "#EAF1FF", fontSize: 14, mr: 2, ml: 2 }}>
              {date}
            </Typography>
          </Box>

          {/*==== City and date===== */}
        </Card>
        {/* Traslate button */}
        <CardActions
          dir={language === "en" ? "rtl" : "ltr"}
          sx={{ justifyContent: "start", width: 400 }}
        >
          <Button
            sx={{ color: "#fff", fontWeight: "300" }}
            onClick={handleTranslatebutton}
          >
            {language === "en" ? "arabic" : "انكليزي"}
          </Button>
        </CardActions>
      </div>
    </ThemeProvider>
  );
}

export default App;
