import moment from "moment";
import { addLocale } from "primereact/api";
const moments = require("moment-timezone");

moments().tz("Asia/Bangkok").format();

const monthNames = [
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม",
];

const _validateDate = (date) => {
  const result = moment(date, [
    "YYYY-MM-DD",
    "YYYY-MM-DD HH:mm:ss",
    "DD/MM/YYYY",
    "DD/MM/YYYY HH:mm:ss",
  ]);

  return result.isValid() ? result : false;
};

const dateFormat = {
  toDate: (date, instead = "") =>
    _validateDate(date) ? new Date(date) : instead,
  toFormat: (value, ftxt, instead = "") => {
    const date = _validateDate(value);

    if (date && ftxt) {
      if (ftxt.search("MName"))
        ftxt = ftxt.replace("MName", monthNames[+date.format("MM") - 1]);

      return date.format(ftxt);
    } else {
      return instead;
    }
  },
  showDateTimeTH: (date) => {
    if (date && moment(date).isValid()) {
      const day = moment.utc(date).tz("Asia/Bangkok").format("DD");
      const month = moment.utc(date).tz("Asia/Bangkok").format("MM");
      const year = moment.utc(date).tz("Asia/Bangkok").format("YYYY");
      const time = moment.utc(date).tz("Asia/Bangkok").format("HH:mm");
      return `${day}/${month}/${year} ${time}`;
    } else {
      return "";
    }
  },
};

const formattedDate = (formatdate) => {
  if (!formatdate) {
    return {
      formattedDate: `วันที่ .............. เดือน ............................ พ.ศ. .................`,
      formattedDateLeave: `-`,
    };
  } else {
    const date = new Date(formatdate);
    const day = date.getDate();
    const monthLong = date.toLocaleString("th-TH", { month: "long" });
    const monthShort = date.toLocaleString("th-TH", { month: "short" });
    const year = date.getFullYear();
    const formattedDate = `วันที่ ${day} เดือน ${monthLong} พ.ศ. ${year + 543}`;
    const formattedDateLeave = `${day} ${monthLong} พ.ศ. ${year + 543}`;
    const formattedDateShort = `${day} ${monthShort} ${year + 543}`;
    const formattedMonth = `${monthLong} ${year + 543}`;
    return { formattedDate, formattedDateLeave, formattedDateShort, formattedMonth };
  }
};

const today = new Date();
const year = today.getFullYear();
// console.log("yy",moments().tz("Asia/Bangkok").add(543,'year').format("yyyy"));
// console.log("year", thaiyear);
addLocale("th", {
  firstDayOfWeek: 0, // Adjust the first day of the week as needed
  dayNames: [
    "อาทิตย์",
    "จันทร์",
    "อังคาร",
    "พุธ",
    "พฤหัสบดี",
    "ศุกร์",
    "เสาร์",
  ],
  dayNamesShort: ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"],
  dayNamesMin: ["อ", "จ", "อ", "พ", "พฤ", "ศ", "ส"],
  monthNames: [
    "มกราคม",
    "กุมภาพันธ์",
    "มีนาคม",
    "เมษายน",
    "พฤษภาคม",
    "มิถุนายน",
    "กรกฎาคม",
    "สิงหาคม",
    "กันยายน",
    "ตุลาคม",
    "พฤศจิกายน",
    "ธันวาคม",
  ],
  monthNamesShort: [
    "ม.ค.",
    "ก.พ.",
    "มี.ค.",
    "เม.ย.",
    "พ.ค.",
    "มิ.ย.",
    "ก.ค.",
    "ส.ค.",
    "ก.ย.",
    "ต.ค.",
    "พ.ย.",
    "ธ.ค.",
  ],
  today: "วันนี้",
  clear: "ล้าง",
  dateFormat: "dd/mm/yy",
});

export default {dateFormat, formattedDate};
