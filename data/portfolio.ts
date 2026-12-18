import type { Language, LocalizedText } from "./translations";

export const email = "alantech2026@gmail.com";
export const github = "https://github.com/a1aN0046";
export const linkedin = "https://www.linkedin.com/in/alan-liu-189415439/";
export const repo = github + "/alanliu-website";

function line(en: string, zh: string, es: string, ja: string): LocalizedText {
  return { en, zh, es, ja };
}

export function copy(lang: Language) {
  const t = (en: string, zh: string, es: string, ja: string) => line(en, zh, es, ja)[lang];
  return {
    study: t(
      "Electrical Engineering at",
      "电气工程本科生 ·",
      "Ingeniería eléctrica en",
      "電気工学専攻 ·",
    ),
    intro: t(
      "I build embedded systems for wearable biosensors, robotics, and motion-controlled games.",
      "我为可穿戴生物传感器、机器人和体感游戏开发嵌入式系统。",
      "Desarrollo sistemas embebidos para biosensores portátiles, robótica y juegos controlados por movimiento.",
      "ウェアラブル生体センサー、ロボット、体感ゲームの組み込みシステムを開発しています。",
    ),
    view: t("View projects", "查看项目", "Ver proyectos", "プロジェクトを見る"),
    projects: t("Personal Projects", "个人项目", "Proyectos personales", "個人プロジェクト"),
    featured: t("Featured", "精选", "Destacado", "注目"),
    video: t("Video link", "演示视频", "Ver video", "動画を見る"),
    page: t("Slide", "幻灯片", "Diapositiva", "スライド"),
    slides: t("View slideshow", "查看幻灯片", "Ver presentación", "スライドを見る"),
    prev: t("Previous slide", "上一页", "Anterior", "前へ"),
    next: t("Next slide", "下一页", "Siguiente", "次へ"),
    close: t("Close", "关闭", "Cerrar", "閉じる"),
    previousPhoto: t("Previous photo", "上一张照片", "Foto anterior", "前の写真"),
    nextPhoto: t("Next photo", "下一张照片", "Foto siguiente", "次の写真"),
    stm32: t("STM32 development board", "STM32 开发板", "Placa de desarrollo STM32", "STM32 開発ボード"),
    sensorTest: t(
      "Sensor board with test leads attached",
      "连接测试线的传感器板",
      "Placa del sensor con cables de prueba",
      "テストリードを接続したセンサー基板",
    ),
    labBench: t(
      "Test bench with microscope, power profiler and debugger",
      "测试台上的显微镜、功耗分析仪和调试器",
      "Banco con microscopio, analizador de consumo y depurador",
      "顕微鏡、消費電力測定器、デバッガーを備えた実験台",
    ),
    sensorPcb: t(
      "Assembled nRF52832 sensor board",
      "完成组装的 nRF52832 传感器板",
      "Placa del sensor nRF52832 ensamblada",
      "実装済みの nRF52832 センサー基板",
    ),
    microscope: t(
      "PCB inspection under the microscope",
      "显微镜下的 PCB 检查",
      "Inspección de la PCB con microscopio",
      "顕微鏡での基板検査",
    ),
    quest: t(
      "I turned six hand gestures into controls for an adventure game. An STM32 classifies accelerometer readings on the device, letting players take on six trials without a keyboard.",
      "我把六种手势变成了冒险游戏的操作指令。STM32 在本地对加速度计数据进行分类，玩家无需键盘就能挑战六道关卡。",
      "Convertí seis gestos en controles de un juego de aventura. Un STM32 clasifica los datos del acelerómetro para superar seis pruebas sin teclado.",
      "6 種類のジェスチャーで操作する冒険ゲームを制作。STM32 上で加速度データを分類し、キーボードなしで 6 つの試練に挑めます。",
    ),
    research: t("Research", "科研", "Investigación", "研究"),
    labRole: t(
      "Undergraduate Research Assistant",
      "本科研究助理",
      "Asistente de investigación",
      "学部研究アシスタント",
    ),
    lab: t(
      "At UCLA’s Interconnected & Integrated Bioelectronics Lab, I assemble and test nRF52832 sensor boards for a wearable FET-based biosensing platform.",
      "我在 UCLA 互联与集成生物电子实验室为基于场效应晶体管的可穿戴生物传感平台组装和测试 nRF52832 传感器电路板。",
      "En el Interconnected & Integrated Bioelectronics Lab de UCLA ensamblo y pruebo placas nRF52832 para una plataforma de biosensores portátiles con transistores FET.",
      "UCLA の Interconnected & Integrated Bioelectronics Lab で、ウェアラブル FET バイオセンサー用の nRF52832 基板を組み立て、評価しています。",
    ),
    labSteps: [
      t(
        "I hand-soldered surface-mount parts, reworked the USB-to-UART bridge and level shifter, and bench-tested the analog circuits.",
        "我手工焊接贴片元件，返修 USB 转 UART 桥和电平转换器，并在台架上测试模拟电路。",
        "Soldé componentes SMD, reparé el puente USB-UART y el conversor de nivel y probé el circuito analógico.",
        "表面実装部品を手はんだ付けし、USB-UART ブリッジとレベル変換器を修理。アナログ回路を評価しました。",
      ),
      t(
        "I traced the UART path in Altium Designer and matched schematic pins to the board layout to locate probe points.",
        "我在 Altium Designer 里追踪 UART 信号路径，对照原理图与 PCB 布局定位探测点。",
        "Seguí la ruta UART en Altium Designer y comparé el esquema con la PCB para localizar puntos de prueba.",
        "Altium Designer で UART 経路を追い、回路図と基板を照合して測定点を特定しました。",
      ),
      t(
        "After fixing a flash programming issue, I loaded diagnostic firmware with Keil µVision and J-Link. Matching the board’s echo to the bytes sent from SSCOM confirmed two-way UART communication.",
        "解决烧录问题后，我用 Keil µVision 和 J-Link 加载诊断固件，并比对 SSCOM 发送的字节和回显，验证 UART 双向通信。",
        "Resolví un problema de programación, cargué el firmware con Keil µVision y J-Link y verifiqué el eco UART con SSCOM.",
        "書き込みの問題を解決し、Keil µVision と J-Link で診断用ファームウェアをロード。SSCOM で UART の双方向通信を確認しました。",
      ),
    ],
    work: t("Work Experience", "工作经历", "Experiencia laboral", "職務経験"),
    seasonal: t("Seasonal", "季节性", "Estacional", "季節契約"),
    vendor: t(
      "Outsourced client projects",
      "外包客户项目",
      "Proyectos subcontratados",
      "外部委託プロジェクト",
    ),
    client: t("Client", "客户", "Cliente", "顧客"),
    vendorIntro: t(
      "I worked through Domorn LLC, an engineering services vendor, on seasonal assignments at client sites in California and Washington.",
      "我通过工程服务供应商 Domorn LLC，在加利福尼亚州和华盛顿州的客户现场从事季节性外包技术工作。",
      "Trabajé a través de Domorn LLC como técnico externo en proyectos estacionales en instalaciones de clientes en California y Washington.",
      "Domorn LLC を通じ、カリフォルニア州とワシントン州の顧客先で季節契約の外部技術者として勤務しました。",
    ),
    teamsHeading: t("Engineering Teams", "工程团队", "Equipos de ingeniería", "エンジニアリングチーム"),
    racingPhoto: t(
      "Bruin Formula Racing · Car 32 on track",
      "Bruin Formula Racing · 赛道上的 32 号赛车",
      "Bruin Formula Racing · Coche 32 en pista",
      "Bruin Formula Racing · 走行中の32号車",
    ),
    ftcPhoto: t(
      "FTC Robotics · Santa Clara QT #1, Qualification Match 2",
      "FTC 机器人 · Santa Clara QT #1 第 2 场资格赛",
      "FTC Robotics · Santa Clara QT #1, segunda ronda clasificatoria",
      "FTC Robotics · Santa Clara QT #1 予選第2試合",
    ),
    linkedinProfile: t(
      "LinkedIn profile",
      "LinkedIn 个人主页",
      "Perfil de LinkedIn",
      "LinkedIn プロフィール",
    ),
    racing: t("Low-Voltage Team Member", "低压组成员", "Equipo de baja tensión", "低電圧チーム"),
    racingBody: t(
      "I work on the sensor breakout board for UCLA’s race car, focusing on the sensor schematics for its data acquisition system.",
      "我参与 UCLA 赛车传感器转接板项目，主要负责数据采集系统的传感器原理图。",
      "Trabajo en la placa de sensores del coche de carreras de UCLA, en los esquemas del sistema de adquisición de datos.",
      "UCLA のレーシングカー向けセンサー基板の開発に参加し、データ収集システムのセンサー回路図を担当しています。",
    ),
    robot: t("Hardware Member", "硬件组成员", "Equipo de hardware", "ハードウェア担当"),
    robotBody: t(
      "I designed and assembled a mecanum drivetrain, odometry pods, linear slides and a claw using Onshape. I also integrated sensors and traced faults with our software team.",
      "我用 Onshape 设计并组装麦克纳姆轮底盘、里程计模块、直线滑轨和机械爪，集成传感器并与软件组共同排查故障。",
      "Diseñé y monté una transmisión mecanum, odometría, guías y una pinza en Onshape. Integré sensores y depuré fallos con el equipo de software.",
      "Onshape でメカナム駆動系、オドメトリ、スライド、爪を設計し組み立てました。センサーを統合し、ソフトウェアチームと不具合を調査しました。",
    ),
    now: t("Present", "至今", "Actualidad", "現在"),
    degree: t(
      "B.S. in Electrical Engineering · Expected June 2030",
      "电气工程理学学士在读 · 预计 2030 年 6 月毕业",
      "Grado en Ingeniería Eléctrica · Junio de 2030 (previsto)",
      "電気工学学士課程 · 2030 年 6 月卒業予定",
    ),
    skills: t("Technical Skills", "技术能力", "Habilidades técnicas", "技術スキル"),
    contact: t("Get in touch", "联系我", "Contacto", "お問い合わせ"),
    labMore: t("Lab notes", "实验记录", "Notas de laboratorio", "実験ノート"),
  };
}
