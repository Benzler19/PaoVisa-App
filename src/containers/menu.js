const accessMenu = ({ PERMISSIONS }) => {
  const master = []
  const course = []
  const measurement = []
  const estimate = []
  const schudule = []
  const summary = []
  const transcript = []
  const test_result = []
  const assessment = []
  const teacher = []
  const teacher_class = []
  const campus = []
  const user = []
  const student = []
  const student_manage = []
  const staff = []
  const staff_move = []
  const staff_discharge = []
  const org_chart = []
  const asset = []
  const award = []
  const report = []
  const upload = []

  const _checkPermission = (data) => {
    const permission = PERMISSIONS.find(
      (item) => item.menu_name === data && item.permission_view === "1"
    )
    if (permission !== undefined) {
      return true
    } else {
      return false
    }
  }
  //#region -----------------user-------------------
  if (1) {
    user.push({
      tag: "NavItem",
      name: "Chart",
      to: "/organize-chart/view",
    })
  }
  if (1) {
    user.push({
      tag: "NavItem",
      name: "Learning_sub_group",
      to: "/learning-sub-group/view",
    })
  }
  //#endregion
  //#region -----------------Master-------------------
  if (1) {
    master.push({
      tag: "NavItem",
      name: "testA1",
      to: "/upload/view",
    })
  }
  //#endregion

  //#region ----------campus------------------

  if (1) {
    campus.push({
      tag: "NavItem",
      name: "รายละเอียดสถานศึกษา",
      to: "/school/view",
    })
  }
  if (1) {
    campus.push({
      tag: "NavItem",
      name: "อาคารและห้องเรียน",
      to: "/building/view",
    })
  }
  if (1) {
    campus.push({
      tag: "NavItem",
      name: "ข้อมูลปีการศึกษา",
      to: "/academic/view",
    })
  }
  if (1) {
    campus.push({
      tag: "NavItem",
      name: "ข้้อมูลชั้นเรียน",
      to: "/upload/view",
    })
  }
  if (1) {
    campus.push({
      tag: "NavItem",
      name: "การจัดการห้องเรียน",
      to: "/upload/view",
    })
  }
  //#endregion

  //#region ----------user------------------
  if (1) {
    user.push({
      tag: "NavItem",
      name: "การจัดการผู้ใช้",
      to: "/user/view",
    })
  }
  if (1) {
    user.push({
      tag: "NavItem",
      name: "การจัดการสิทธิ์",
      to: "/permission/view",
    })
  }
  //#endregion

  //#region ----------student------------------
  if (1) {
    student.push({
      tag: "NavItem",
      name: "ข้อมูลนักเรียนปัจจุบัน",
      to: "/student/view",
    })
  }
  if (1) {
    student.push({
      tag: "NavItem",
      name: "ข้อมูลนัักเรียนสมัครใหม่",
      to: "/student/view",
    })
  }
  if (1) {
    student.push({
      tag: "NavItem",
      name: "ข้อมูลนักเรียนประจำห้อง",
      to: "/student/view",
    })
  }
  //#endregion
  //#region ----------student-manage------------------
  if (1) {
    student_manage.push({
      tag: "NavItem",
      name: "ข้อมูลนักเรียนย้ายเข้า",
      to: "/student/view",
    })
  }
  if (1) {
    student_manage.push({
      tag: "NavItem",
      name: "ข้อมูลนักเรียนย้ายออก",
      to: "/student/view",
    })
  }
  if (1) {
    student_manage.push({
      tag: "NavItem",
      name: "ข้อมูลนักเรียนออกจากโรงเรียน",
      to: "/student/view",
    })
  }
  //#endregion

  //#region ----------staff------------------
  if (1) {
    staff.push({
      tag: "NavItem",
      name: "ข้อมูลบุคลากรปัจจุบัน",
      to: "/staff/view",
    })
  }
  if (1) {
    staff.push({
      tag: "NavItem",
      name: "ข้อมูลบุคลากรเข้าใหม่",
      to: "/staff/view",
    })
  }
  //#endregion
  //#region ----------staff-move------------------
  if (1) {
    staff_move.push({
      tag: "NavItem",
      name: "ข้อมูลบุคลากรย้ายเข้า",
      to: "/staff/view",
    })
  }
  if (1) {
    staff_move.push({
      tag: "NavItem",
      name: "ข้อมูลบุคลากรย้ายออก",
      to: "/staff/view",
    })
  }
  //#endregion
  //#region ----------staff-discharge------------------
  if (1) {
    staff_discharge.push({
      tag: "NavItem",
      name: "ข้อมูลบุคลากรลาออก",
      to: "/staff/view",
    })
  }
  if (1) {
    staff_discharge.push({
      tag: "NavItem",
      name: "ข้อมูลบุคลากรเกษียณ",
      to: "/staff/view",
    })
  }
  //#endregion
  //#region ----------org_chart------------------
  if (1) {
    org_chart.push({
      tag: "NavItem",
      name: "กำหนดโครงสร้างผังองค์กร",
      to: "/org-pos",
    })
  }
  if (1) {
    org_chart.push({
      tag: "NavItem",
      name: "เพิ่มบุคลากรผังองค์กร",
      to: "/org-chart",
    })
  }
  //#endregion

  //#region -----------------Course-------------------//

  if (1) {
    course.push({
      tag: "NavItem",
      name: "วิชา",
      to: "/subject/view",
    })
  }
  if (1) {
    course.push({
      tag: "NavItem",
      name: "กิจกรรมพัฒนาผู้เรียน",
      to: "/activity/view",
    })
  }
  if (1) {
    course.push({
      tag: "NavItem",
      name: "กลุ่มสาระการเรียนรู้",
      to: "/learning_sub_group_table/view",
    })
  }
  if (1) {
    course.push({
      tag: "NavItem",
      name: "หลักสูตรแผนการเรียน",
      to: "/curriculum/view",
    })
  }
  if (1) {
    course.push({
      tag: "NavItem",
      name: "ลงทะเบียนนักเรียน",
      to: "/upload/view",
    })
  }
  //#endregion
  //#region -----------------schudule-------------------//

  if (1) {
    schudule.push({
      tag: "NavItem",
      name: "ตารางเรียน",
      to: "/upload/view",
    })
  }
  if (1) {
    schudule.push({
      tag: "NavItem",
      name: "ตารางสอน",
      to: "/upload/view",
    })
  }
  if (1) {
    schudule.push({
      tag: "NavItem",
      name: "ตารางการใช้ห้องเรียน",
      to: "/upload/view",
    })
  }
  if (1) {
    schudule.push({
      tag: "NavItem",
      name: "ปฏิทินการเรียนการสอน",
      to: "/upload/view",
    })
  }
  if (1) {
    schudule.push({
      tag: "NavItem",
      name: "ตารางกิจกรรม",
      to: "/upload/view",
    })
  }
  //#endregion
  //#region -----------------summary-------------------//

  if (1) {
    measurement.push({
      tag: "NavItem",
      name: "คุณลักษณะอันพึงประสงค์",
      to: "/upload/view",
    })
  }
  if (1) {
    measurement.push({
      tag: "NavItem",
      name: "การอ่านคิดวิเคราะห์",
      to: "/upload/view",
    })
  }
  //#endregion
  //#region -----------------estimate-------------------//

  if (1) {
    estimate.push({
      tag: "NavItem",
      name: "คุณลักษณะอันพึงประสงค์",
      to: "/upload/view",
    })
  }
  if (1) {
    estimate.push({
      tag: "NavItem",
      name: "การอ่านคิดวิเคราะห์",
      to: "/upload/view",
    })
  }
  //#endregion
  //#region -----------------summary-------------------//
  if (1) {
    summary.push({
      tag: "NavItem",
      name: "คะแนนการเรียน สอบ",
      to: "/upload/view",
    })
  }
  if (1) {
    summary.push({
      tag: "NavItem",
      name: "ผลกิจกรรมพัฒนาผู้เรียน",
      to: "/upload/view",
    })
  }
  if (1) {
    summary.push({
      tag: "NavItem",
      name: "ผลคุณลักษณะอันพึงประสงคฺ",
      to: "/upload/view",
    })
  }
  if (1) {
    summary.push({
      tag: "NavItem",
      name: "ผลการอ่านคิดวิเคราะห์",
      to: "/upload/view",
    })
  }
  if (1) {
    summary.push({
      tag: "NavItem",
      name: "เวลาเข้าเรียน",
      to: "/upload/view",
    })
  }
  //#endregion
  //#region -----------------transcript-------------------//
  if (1) {
    transcript.push({
      tag: "NavItem",
      name: "ระเบียน ปพ.1",
      to: "/upload/view",
    })
  }
  if (1) {
    transcript.push({
      tag: "NavItem",
      name: "ใบวุฒิ ปพ.2",
      to: "/upload/view",
    })
  }
  if (1) {
    transcript.push({
      tag: "NavItem",
      name: " ปพ.3",
      to: "/upload/view",
    })
  }
  if (1) {
    transcript.push({
      tag: "NavItem",
      name: "สมุด ปพ.5",
      to: "/upload/view",
    })
  }
  if (1) {
    transcript.push({
      tag: "NavItem",
      name: " ปพ.6",
      to: "/upload/view",
    })
  }
  if (1) {
    transcript.push({
      tag: "NavItem",
      name: "ใบรับรอง ปพ.7",
      to: "/upload/view",
    })
  }
  //#endregion
  //#region -----------------test_result-------------------//
  if (1) {
    test_result.push({
      tag: "NavItem",
      name: "ผลคะแนน",
      to: "/upload/view",
    })
  }
  if (1) {
    test_result.push({
      tag: "NavItem",
      name: "รายชื่อนักเรียน มส",
      to: "/upload/view",
    })
  }
  if (1) {
    test_result.push({
      tag: "NavItem",
      name: "รายชื่่อนักเรียน ไม่ผ่าน",
      to: "/upload/view",
    })
  }
  if (1) {
    test_result.push({
      tag: "NavItem",
      name: "ผลคะแนนสอบซ่อม",
      to: "/upload/view",
    })
  }
  //#endregion
  //#region -----------------assessment-------------------//
  if (1) {
    assessment.push({
      tag: "NavItem",
      name: "สมรรถนะผู้เรียน",
      to: "/upload/view",
    })
  }
  if (1) {
    assessment.push({
      tag: "NavItem",
      name: "การประเมินตนเอง",
      to: "/upload/view",
    })
  }
  if (1) {
    assessment.push({
      tag: "NavItem",
      name: "การประเมินโดยครู",
      to: "/upload/view",
    })
  }
  if (1) {
    assessment.push({
      tag: "NavItem",
      name: "สรุปผลการประเมิน",
      to: "/upload/view",
    })
  }
  //#endregion
  //#region -----------------teacher-------------------//
  if (1) {
    teacher.push({
      tag: "NavItem",
      name: "ตารางสอน",
      to: "/upload/view",
    })
  }
  if (1) {
    teacher.push({
      tag: "NavItem",
      name: "บันทึกเวลาเรียน",
      to: "/upload/view",
    })
  }
  if (1) {
    teacher.push({
      tag: "NavItem",
      name: "บันทึกผลการเรียน",
      to: "/upload/view",
    })
  }
  //#endregion
  //#region ----------------teacher_class-------------------//
  if (1) {
    teacher_class.push({
      tag: "NavItem",
      name: "นักเรียนมา ลา ขาด",
      to: "/upload/view",
    })
  }
  if (1) {
    teacher_class.push({
      tag: "NavItem",
      name: "ประเมินคุณลักษณะอันพึงประสงค์",
      to: "/upload/view",
    })
  }
  if (1) {
    teacher_class.push({
      tag: "NavItem",
      name: "ประเมินการอ่าน คิด วิเคราะห์",
      to: "/upload/view",
    })
  }
  if (1) {
    teacher_class.push({
      tag: "NavItem",
      name: "ข้อมูล ปพ.6",
      to: "/upload/view",
    })
  }
  //#endregion

  //#region ----------------asset-------------------//
  if (1) {
    asset.push({
      tag: "NavItem",
      name: "ทะเบียนสินทรัพย์",
      to: "/asset/view",
    })
  }
  //#endregion

  //#region ----------------award-------------------//
  if (1) {
    award.push({
      tag: "NavItem",
      name: "รางวัลโรงเรียน",
      to: "/award/view",
    })
  }
  if (1) {
    award.push({
      tag: "NavItem",
      name: "รางวัลบุคลากร",
      to: "/award/view",
    })
  }
  if (1) {
    award.push({
      tag: "NavItem",
      name: "รางวัลนักเรียน",
      to: "/award/view",
    })
  }
  //#endregion

  //#region ----------------report-------------------//
  if (1) {
    report.push({
      tag: "NavItem",
      name: "ข้อมูลบุคลากรทางการศึกษา",
      to: "/report/view",
    })
  }
  if (1) {
    report.push({
      tag: "NavItem",
      name: "ข้อมูลการจัดการเรียนการสอน",
      to: "/report/view",
    })
  }
  if (1) {
    report.push({
      tag: "NavItem",
      name: "ข้อมูลนักเรียน",
      to: "/report/view",
    })
  }
  if (1) {
    report.push({
      tag: "NavItem",
      name: "ข้อมูลสำนักการศึกษา ฯ ",
      to: "/report/view",
    })
  }
  if (1) {
    report.push({
      tag: "NavItem",
      name: "ข้อมูลพัสดุและทรัพย์สิน",
      to: "/report/view",
    })
  }
  if (1) {
    report.push({
      tag: "NavItem",
      name: "งบประมาณและแผนพัฒนาการศึกษา",
      to: "/report/view",
    })
  }
  if (1) {
    report.push({
      tag: "NavItem",
      name: "การประกันคุณภาพการศึกษา",
      to: "/report/view",
    })
  }
  if (1) {
    report.push({
      tag: "NavItem",
      name: "ข้อมูลการจัดอบรมครู",
      to: "/report/view",
    })
  }
  if (1) {
    report.push({
      tag: "NavItem",
      name: "ข้อมูลศูนย์พัฒนาวิชาการ",
      to: "/report/view",
    })
  }
  if (1) {
    report.push({
      tag: "NavItem",
      name: "ข้อมูลรางวัลและผลงาน",
      to: "/report/view",
    })
  }
  //#endregion

  //#region ----------------upload-------------------//
  if (1) {
    upload.push({
      tag: "NavItem",
      name: "upload file",
      to: "/upload/view",
    })
  }
  //#endregion
  const main_menu = []
  const student_info = []
  const personnel = []
  const academic = []
  const asset_menu = []
  const award_menu = []
  const report_menu = []
  const upload_menu = []

  //#region ------------------asset_menu-----------------//
  if (asset.length) {
    asset_menu.push({
      title: "ข้อมูลทะเบียนทรัพย์สิน",
      title_item: [...asset],
    })
  }
  //#endregion
  //#region ------------------main_menu-----------------//
  if (campus.length) {
    main_menu.push({
      title: "ข้อมูลสถานศึกษา",
      title_item: [...campus],
    })
  }
  if (user.length) {
    main_menu.push({
      title: "ข้อมูลผู้ใช้",
      title_item: [...user],
    })
  }
  //#endregion
  //#region ------------------student_info-----------------//
  if (student.length) {
    student_info.push({
      title: "ข้อมูลนักเรียน",
      title_item: [...student],
    })
  }
  if (student_manage.length) {
    student_info.push({
      title: "ข้อมูลนักเรียน เข้า-ย้าย",
      title_item: [...student_manage],
    })
  }
  //#endregion
  //#region ------------------personnel-----------------//
  if (staff.length) {
    personnel.push({
      title: "ข้อมูลบุคลากร",
      title_item: [...staff],
    })
  }
  if (staff_move.length) {
    personnel.push({
      title: "ข้อมูลบุคลากร เข้า-ออก",
      title_item: [...staff_move],
    })
  }
  if (staff_discharge.length) {
    personnel.push({
      title: "ข้อมูลบุคลากรลาออก",
      title_item: [...staff_discharge],
    })
  }
  if (org_chart.length) {
    personnel.push({
      title: "ผังองค์กร",
      title_item: [...org_chart],
    })
  }
  //#endregion
  //#region ------------------academic-----------------//
  if (course.length) {
    academic.push({
      title: "หลักสูตร",
      title_item: [...course],
    })
  }
  if (measurement.length) {
    academic.push({
      title: "ดัชนีชี้วัด",
      title_item: [...measurement],
    })
  }
  if (estimate.length) {
    academic.push({
      title: "ตารางสอน/ตารางสอน",
      title_item: [...estimate],
    })
  }
  if (schudule.length) {
    academic.push({
      title: "เกณฑ์ประเมินผล",
      title_item: [...schudule],
    })
  }
  if (summary.length) {
    academic.push({
      title: "ผลการเรียน",
      title_item: [...summary],
    })
  }
  if (transcript.length) {
    academic.push({
      title: "ออกหลักฐานการศึกษา",
      title_item: [...transcript],
    })
  }
  if (test_result.length) {
    academic.push({
      title: "แจ้งผลสอบ",
      title_item: [...test_result],
    })
  }
  if (assessment.length) {
    academic.push({
      title: "ประเมินสถานะผู้เรียน",
      title_item: [...assessment],
    })
  }
  if (teacher.length) {
    academic.push({
      title: "งานครูผู้สอน",
      title_item: [...teacher],
    })
  }
  if (teacher_class.length) {
    academic.push({
      title: "งานครูประจำชั้น",
      title_item: [...teacher_class],
    })
  }
  //#endregion
  //#region ------------------award_menu-----------------//
  if (award.length) {
    award_menu.push({
      title: "ผลงาน",
      title_item: [...award],
    })
  }
  //#endregion
  //#region ------------------report_menu-----------------//
  if (report.length) {
    report_menu.push({
      title: "รายงานสำนักการศึกษา",
      title_item: [...report],
    })
  }
  //#endregion
  //#region ------------------upload_menu-----------------//
  if (upload.length) {
    upload_menu.push({
      title: "อัปโหลด",
      title_item: [...upload],
    })
  }
  //#endregion

  const tabs = []
  if (main_menu.length) {
    tabs.push({
      title: "main_menu",
      tabs_item: [...main_menu],
    })
  }
  if (student_info.length) {
    tabs.push({
      title: "student_info",
      tabs_item: [...student_info],
    })
  }
  if (personnel.length) {
    tabs.push({
      title: "personnel",
      tabs_item: [...personnel],
    })
  }
  if (academic.length) {
    tabs.push({
      title: "academic",
      tabs_item: [...academic],
    })
  }
  if (asset_menu.length) {
    tabs.push({
      title: "asset_menu",
      tabs_item: [...asset_menu],
    })
  }
  if (award_menu.length) {
    tabs.push({
      title: "award_menu",
      tabs_item: [...award_menu],
    })
  }
  if (report_menu.length) {
    tabs.push({
      title: "report_menu",
      tabs_item: [...report_menu],
    })
  }
  if (upload_menu.length) {
    tabs.push({
      title: "upload_menu",
      tabs_item: [...upload_menu],
    })
  }
  return tabs
}

export default accessMenu
