import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  ChevronRight,
  CirclePause,
  CircuitBoard,
  Compass,
  Cpu,
  ExternalLink,
  Mail,
  Map,
  Menu,
  Play,
  Radio,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react'

const navItems = [
  { label: '关于', target: 'about' },
  { label: '项目', target: 'projects' },
  { label: '能力', target: 'strengths' },
]

const capabilities = [
  {
    icon: CircuitBoard,
    number: '01',
    title: '硬件到板级实现',
    body: '从接口、电源与器件选择，到主控板和驱动板的原理图设计，围绕机器人实际约束做取舍。',
    tags: ['STM32', 'PCB', 'CAN', '电机驱动'],
    tone: 'lime',
  },
  {
    icon: SlidersHorizontal,
    number: '02',
    title: '实时控制与通信',
    body: '把传感、控制与执行拆成可调试的实时链路，用明确协议连接 MCU、上位机与外设。',
    tags: ['FreeRTOS', 'USB CDC', 'PID', 'DMA'],
    tone: 'blue',
  },
  {
    icon: Map,
    number: '03',
    title: '智能算法与自主决策',
    body: '围绕建图、定位、路径规划与覆盖策略组织算法链路，让机器人依据环境状态生成可执行的自主行动。',
    tags: ['SLAM', 'AMCL', 'Nav2', '覆盖规划'],
    tone: 'orange',
  },
  {
    icon: ShieldCheck,
    number: '04',
    title: '系统化调试',
    body: '用接口边界、可观测状态和迭代记录定位问题，让跨硬件、固件与软件的联调可持续推进。',
    tags: ['架构设计', '状态机', '验证', '协作'],
    tone: 'white',
  },
]

const projects = [
  {
    id: 'robomaster',
    index: '01',
    category: 'ROBOMASTER CONTROL SYSTEM / 2023.09 - 2025.04',
    title: 'RoboMaster 机器人电控系统',
    subtitle: '24 无人机云台、25 全向轮哨兵与消息中心',
    description:
      '参与 24 赛季哨兵；负责 24 赛季无人机云台与 25 赛季全向轮哨兵电控，完成云台双环、全向轮底盘与双板消息架构。',
    tags: ['云台双环', '全向轮底盘', '消息中心', 'STM32F407'],
  },
  {
    id: 'trash',
    index: '02',
    category: 'EMBEDDED SYSTEM / 2024.09 - 2025.08',
    title: '智能垃圾分类装置',
    subtitle: '8 段传送带的 CAN 分布式控制与两版 PCB 迭代',
    description:
      '主导主控板、两版 CAN 电机从机板与主从固件，把约 16 根独立 PWM 控制线重构为 6 线主干。',
    tags: ['STM32F103', 'CAN 分布式从机', 'A4950', 'PCB V1 / V2'],
  },
  {
    id: 'cleanbot',
    index: '03',
    category: 'AUTONOMOUS ROBOT / 2025.09 - 2026.01',
    title: 'CleanBot 双全智能扫地机器人',
    subtitle: '从实时控制到自主覆盖清扫',
    description:
      '以 STM32/FreeRTOS 为执行层、ROS 2 为决策层，贯通雷达感知、导航与覆盖路径规划。',
    tags: ['STM32F407', 'ROS 2', 'Nav2', 'FreeRTOS'],
  },
]

const trashSystemPhoto = {
  kicker: 'SYSTEM HARDWARE / PHYSICAL',
  title: '整机内部硬件集成',
  image: '/assets/trash-can/media/hardware-system.jpg',
  alt: '智能垃圾分类装置内部硬件、供电模块、视觉计算单元与线束实物',
}

const trashBoardMedia = [
  {
    id: 'driver-v1',
    kicker: 'PCB V1 / PHYSICAL',
    title: '传送带驱动板 V1',
    image: '/assets/trash-can/media/conveyor-driver-v1.jpg',
    alt: '八块紫色传送带驱动板 V1 实物',
  },
  {
    id: 'driver-v2',
    kicker: 'PCB V2 / PHYSICAL',
    title: '传送带驱动板 V2',
    image: '/assets/trash-can/media/conveyor-driver-v2.jpg',
    alt: '多块绿色紧凑型传送带驱动板 V2 实物',
  },
  {
    id: 'master-schematic',
    kicker: 'MASTER / SCHEMATIC',
    title: '主控板原理图',
    image: '/assets/schematics/master-controller.png',
    alt: '智能垃圾分类装置主控板原理图',
    schematic: true,
  },
  {
    id: 'driver-schematic',
    kicker: 'DRIVER / SCHEMATIC',
    title: '传送带驱动板原理图',
    image: '/assets/schematics/conveyor-driver.png',
    alt: '智能垃圾分类装置传送带驱动板原理图',
    schematic: true,
  },
]

const trashProjectWork = [
  {
    metric: '8 SEGMENTS',
    title: '把独立 PWM 线改成 CAN 节点',
    body: '针对 8 段独立传送带逐件分离垃圾的需求，将约 16 根独立 PWM 控制线重构为可寻址的 CAN 分布式从机。',
    tags: ['CAN 500 kbps', 'Board ID', '分布式控制'],
  },
  {
    metric: '06 WIRES',
    title: '共享供电与通信主干',
    body: '使用 2 根 12V 电机供电、2 根 CAN 与 2 根集中 5V 供电；集中 5V 避免每块从机重复配置降压模块。',
    tags: ['12V', 'CANH / CANL', '5V'],
  },
  {
    metric: '8-BYTE / 2 ORDERS',
    title: '双订单帧与本地执行',
    body: '从机按 Board ID 解析 8 字节双订单帧，以 A4950 和双 PWM 驱动有刷直流电机，并执行速度步进。',
    tags: ['A4950', '双 PWM', '速度步进'],
  },
  {
    metric: 'HW + FW',
    title: '从板卡到固件联调',
    body: '主导主控板、两版从机板、主控 / 从机固件、供电与降压设计，并完成制板、焊接、调试及传送带结构迭代。',
    tags: ['原理图', '固件', '焊接调试'],
  },
]

const cleanBotDiagrams = [
  {
    id: 'overall-control',
    number: '01',
    kicker: 'SYSTEM / END-TO-END',
    title: '端到端控制链',
    summary: 'ROS 2 空间决策、Nav2 运动执行、USB 通信与 STM32 轮速内环连接成一条完整链路。',
    image: '/assets/cleanbot/diagrams/01-overall-control-loop.svg',
    alt: 'CleanBot 从 ROS 2 空间决策到 STM32 实时执行的端到端控制系统图',
  },
  {
    id: 'coverage-planning',
    number: '02',
    kicker: 'PLANNING / COVERAGE',
    title: '自动覆盖规划',
    summary: '占据栅格经过图像处理、区域分解、弓形覆盖和 ACO 排序后，交由 Nav2 逐航点执行。',
    image: '/assets/cleanbot/diagrams/05-coverage-planning-pipeline.svg',
    alt: 'CleanBot 从占据栅格地图到 Nav2 航点执行的自动覆盖清扫规划图',
  },
  {
    id: 'ros2-decision',
    number: '03',
    kicker: 'ROS 2 / AUTONOMY',
    title: 'ROS 2 决策与导航',
    summary: '组织雷达感知、建图定位、任务规划、Nav2 与 ros2_control 底盘接口。',
    image: '/assets/cleanbot/diagrams/02-ros2-decision-loop.svg',
    alt: 'CleanBot ROS 2 感知定位、任务规划、Nav2 与 ros2_control 数据流图',
  },
  {
    id: 'stm32-control',
    number: '04',
    kicker: 'STM32 / REALTIME',
    title: 'STM32 实时控制',
    summary: '以 FreeRTOS 划分通信、电机、传感器与 IMU 任务，并完成轮速闭环和清洁执行器控制。',
    image: '/assets/cleanbot/diagrams/03-stm32-realtime-loop.svg',
    alt: 'CleanBot STM32F407 与 FreeRTOS 实时控制任务及执行链路图',
  },
  {
    id: 'usb-protocol',
    number: '05',
    kicker: 'USB CDC / PROTOCOL',
    title: 'USB CDC 通信协议',
    summary: '用二进制帧连接 ROS 2 与 STM32，覆盖 CRC、FSM、ACK、序号、心跳与断连处理。',
    image: '/assets/cleanbot/diagrams/04-usb-protocol-sequence.svg',
    alt: 'CleanBot ROS 2 上位机与 STM32 下位机之间的 USB CDC 通信时序图',
  },
]

const roboMasterStages = [
  {
    season: '24 / SENTINEL',
    role: '参与',
    title: '24 赛季哨兵',
    body: '参与多控制板哨兵电控开发与整车联调，配合底盘、云台、通信和设备驱动的板间协同。',
  },
  {
    season: '24 / DRONE',
    role: '负责',
    title: '无人机 Pitch / Yaw 云台',
    body: '负责 Pitch / Yaw 云台控制，以 IMU 与电机反馈实现角度—速度双环，并完成模式切换与联调。',
  },
  {
    season: '25 / OMNI SENTINEL',
    role: '负责',
    title: '全向轮哨兵整车电控',
    body: '负责双 C 板整车电控，覆盖全向轮底盘、云台、消息中心以及视觉、导航和裁判数据接入。',
  },
]

const roboMasterDiagrams = [
  {
    id: 'dual-board',
    index: '01',
    label: '双 C 板数据流',
    title: '双 C 板整车控制数据流',
    description: '遥控、导航、视觉与裁判数据在云台板、底盘板和执行器之间的完整流向。',
    src: '/assets/robomaster/visualizations/dual-board-system-flow.html',
  },
  {
    id: 'message-center',
    index: '02',
    label: '消息中心',
    title: '发布—订阅消息中心',
    description: 'Topic、Publisher 与 Subscriber 如何隔离业务模块，并在两块控制板上组织命令与反馈。',
    src: '/assets/robomaster/visualizations/message-center-architecture.html',
  },
  {
    id: 'gimbal',
    index: '03',
    label: '云台控制',
    title: 'Pitch / Yaw 云台级联控制',
    description: '从 GimbalCMD 到电机任务，展开角度环、速度环、IMU 与编码器反馈链路。',
    src: '/assets/robomaster/visualizations/gimbal-control-chain.html',
  },
  {
    id: 'chassis',
    index: '04',
    label: '底盘控制',
    title: '全向轮底盘控制',
    description: '命令汇合、速度坐标变换、四轮运动学、功率约束与 M3508 双环控制。',
    src: '/assets/robomaster/visualizations/chassis-control-chain.html',
  },
  {
    id: 'rtos',
    index: '05',
    label: '任务节拍',
    title: 'FreeRTOS 双板任务节拍',
    description: 'INS、Robot、VisionCom、Motor、Daemon 与 UI 等任务的周期、优先级和控制接力。',
    src: '/assets/robomaster/visualizations/rtos-task-pipeline.html',
  },
]

const roboMasterWork = [
  {
    metric: '04 × M3508',
    title: '全向轮底盘控制',
    body: '完成云台 / 底盘速度坐标变换、四轮运动学解算与云台跟随偏角 PID；四路 M3508 采用速度 / 电流双环控制。',
    tags: ['坐标变换', '运动学', '偏角 PID'],
  },
  {
    metric: 'PITCH / YAW',
    title: '云台级联闭环',
    body: '基于 IMU 与电机反馈构建角度—速度双环，并加入积分限幅、微分滤波、变速积分、输出限幅和模式切换。',
    tags: ['IMU', '角度环', '速度环'],
  },
  {
    metric: 'PUB / SUB',
    title: '发布—订阅消息中心',
    body: '统一 CMD、云台、底盘的命令 / 反馈接口，适配双板 CAN、视觉与导航输入，以及裁判数据回传。',
    tags: ['Topic', 'CANComm', '模块解耦'],
  },
  {
    metric: '2 → 7',
    title: '电控组建设与复用',
    body: '建立组员选拔、分层培训、团队 Git 组织和统一开发架构；25 赛季除腿式步兵外，其余兵种均采用消息中心架构。',
    tags: ['培训体系', 'Git', '多兵种复用'],
  },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const focusableSelector = [
  'a[href]',
  'button:not([disabled])',
  'iframe',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

function useModalFocus(onClose) {
  const containerRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    previousFocusRef.current = document.activeElement
    const frame = window.requestAnimationFrame(() => {
      containerRef.current?.querySelector(focusableSelector)?.focus()
    })

    return () => {
      window.cancelAnimationFrame(frame)
      previousFocusRef.current?.focus?.()
    }
  }, [])

  const handleKeyDown = (event) => {
    event.stopPropagation()
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key !== 'Tab') return

    const focusable = [...containerRef.current.querySelectorAll(focusableSelector)].filter(
      (element) => element.getClientRects().length > 0,
    )
    if (!focusable.length) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return { containerRef, handleKeyDown }
}

function App() {
  const [activeProject, setActiveProject] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const videoRef = useRef(null)
  const [videoPlaying, setVideoPlaying] = useState(true)

  useEffect(() => {
    const onKeydown = (event) => {
      if (event.key === 'Escape') {
        setActiveProject(null)
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeydown)
    return () => window.removeEventListener('keydown', onKeydown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = activeProject || menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [activeProject, menuOpen])

  const toggleVideo = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play()
      setVideoPlaying(true)
    } else {
      video.pause()
      setVideoPlaying(false)
    }
  }

  return (
    <main>
      <header className="site-header">
        <button className="brand" onClick={() => scrollTo('top')} aria-label="回到首页">
          <span className="brand-mark">LZ</span>
          <span className="brand-word">LAB / 00</span>
        </button>
        <nav className="desktop-nav" aria-label="主导航">
          {navItems.map((item) => (
            <button key={item.target} onClick={() => scrollTo(item.target)}>
              {item.label}
            </button>
          ))}
        </nav>
        <button className="header-contact" onClick={() => scrollTo('contact')}>
          建立联系 <ArrowUpRight size={15} strokeWidth={1.8} />
        </button>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(true)}
          aria-label="打开导航菜单"
        >
          <Menu size={21} />
        </button>
      </header>

      <section className="hero" id="top" aria-label="首页">
        <div className="hero-media" aria-hidden="true">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster="/assets/rmbc-event.jpg"
            onPlay={() => setVideoPlaying(true)}
            onPause={() => setVideoPlaying(false)}
          >
            <source src="/assets/rmbc-hero.mp4" type="video/mp4" />
          </video>
          <div className="hero-media-shade" />
          <div className="hero-grid" />
          <div className="hero-scanline" />
        </div>

        <div className="hero-content shell">
          <div className="hero-topline reveal">
            <span className="signal"><i /> BUILDING ROBOT SYSTEMS</span>
            <span>CHONGQING / CN · 2026</span>
          </div>
          <div className="hero-title-wrap">
            <p className="eyebrow reveal delay-1">ROBOTICS FULL-STACK ENGINEER</p>
            <h1 className="hero-title reveal delay-1">
              让机器人
              <span>从电路到行动</span>
            </h1>
            <div className="hero-copy-row reveal delay-2">
              <p>
                李铸铭，机器人全栈工程师。<br />
                在硬件、嵌入式与自主系统之间，构建有据可查、可持续验证的闭环。
              </p>
              <button className="round-arrow" onClick={() => scrollTo('projects')} aria-label="查看精选项目">
                <ArrowDownRight size={27} strokeWidth={1.5} />
              </button>
            </div>
          </div>
          <div className="hero-footer reveal delay-3">
            <div className="hero-disciplines">
              <span>HARDWARE</span>
              <span>FIRMWARE</span>
              <span>ROBOTICS SOFTWARE</span>
            </div>
            <button className="video-toggle" onClick={toggleVideo}>
              {videoPlaying ? <CirclePause size={16} /> : <Play size={16} fill="currentColor" />}
              {videoPlaying ? '暂停背景影像' : '播放背景影像'}
            </button>
          </div>
        </div>
      </section>

      <section className="about section-band" id="about">
        <div className="shell">
          <div className="section-intro">
            <p className="eyebrow">01 / PROFILE</p>
            <p className="section-sidecopy">从竞赛现场、实验台到仿真环境，持续将想法收束成可验证的系统。</p>
          </div>
          <div className="profile-grid">
            <figure className="portrait-frame">
              <img src="/assets/portrait-robomaster.jpg" alt="李铸铭在 RoboMaster 现场" />
              <figcaption>
                <span>LI ZHUMING</span>
                <span>ROBOTICS ENGINEERING</span>
              </figcaption>
              <div className="portrait-crosshair" aria-hidden="true" />
            </figure>
            <div className="profile-copy">
              <p className="big-statement">
                我关注的不是单一模块，而是系统如何在真实约束里<span>清晰协同</span>。
              </p>
              <p className="body-copy">
                就读于重庆大学机器人工程专业。我的工程实践横跨板级硬件、STM32 实时固件、通信协议、ROS 2
                导航和清扫规划；每一次设计都从接口、约束与可调试性出发。
              </p>
              <div className="profile-meta">
                <div>
                  <span className="meta-label">CURRENT FOCUS</span>
                  <strong>机器人全栈系统</strong>
                </div>
                <div>
                  <span className="meta-label">EDUCATION</span>
                  <strong>重庆大学 · 机器人工程</strong>
                </div>
                <div>
                  <span className="meta-label">NEXT STATION</span>
                  <strong>SUTD Robotics &amp; Automation</strong>
                </div>
              </div>
              <button className="inline-link" onClick={() => scrollTo('contact')}>
                联系方式 <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
          <div className="fact-strip" aria-label="工程履历摘要">
            <div><strong>2023</strong><span>从 RoboMaster 开始的系统工程实践</span></div>
            <div><strong>03</strong><span>竞赛、嵌入式与自主移动三条项目主线</span></div>
            <div><strong>HW / FW / AI</strong><span>硬件、实时控制与智能算法协同</span></div>
            <div><strong>2026</strong><span>SUTD Robotics &amp; Automation</span></div>
          </div>
        </div>
      </section>

      <section className="projects section-band" id="projects">
        <div className="shell">
          <div className="section-intro project-intro">
            <div>
              <p className="eyebrow">02 / SELECTED WORK</p>
              <h2>从赛场到实验台，<br />我做过的机器人。</h2>
            </div>
            <p className="section-sidecopy">这里收录了我参与的项目，也保留了设计、图纸与公开演示的线索。</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={() => setActiveProject(project.id)} />
            ))}
          </div>
        </div>
      </section>

      <section className="strengths section-band" id="strengths">
        <div className="shell">
          <div className="section-intro">
            <div>
              <p className="eyebrow">03 / WORKING RANGE</p>
              <h2>将复杂问题<br />拆成可运行的层。</h2>
            </div>
            <p className="section-sidecopy">以完整链路的工程视角，在不同抽象层级之间切换和对齐。</p>
          </div>
          <div className="capability-grid">
            {capabilities.map(({ icon: Icon, ...capability }) => (
              <article className={`capability-card ${capability.tone}`} key={capability.number}>
                <div className="card-topline"><span>{capability.number}</span><Icon size={23} strokeWidth={1.5} /></div>
                <h3>{capability.title}</h3>
                <p>{capability.body}</p>
                <div className="tag-row">
                  {capability.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-orbit orbit-one" aria-hidden="true" />
        <div className="contact-orbit orbit-two" aria-hidden="true" />
        <div className="contact-grid" aria-hidden="true" />
        <div className="shell contact-content">
          <p className="eyebrow">04 / GET IN TOUCH</p>
          <h2>下一个难题，<br /><span>一起让它运行。</span></h2>
          <p className="contact-copy">欢迎就机器人控制、嵌入式系统、ROS 2 或合作机会交流。</p>
          <div className="contact-actions">
            <a className="primary-contact" href="mailto:3893700481@qq.com" aria-label="发送邮件至 3893700481@qq.com">
              <Mail size={18} /> 3893700481@qq.com
            </a>
          </div>
          <div className="contact-footer">
            <span>LI ZHUMING / ROBOTICS FULL-STACK ENGINEER</span>
            <span>© 2026</span>
          </div>
        </div>
      </section>

      {activeProject && <ProjectDialog projectId={activeProject} onClose={() => setActiveProject(null)} />}
      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </main>
  )
}

function ProjectCard({ project, onOpen }) {
  const isTrash = project.id === 'trash'
  const isRoboMaster = project.id === 'robomaster'
  return (
    <article className={`project-card ${project.id}`}>
      <button className="project-click-target" onClick={onOpen} aria-label={`打开${project.title}详情`} />
      <div className="project-visual" aria-hidden="true">
        {isRoboMaster ? <RoboMasterVisual /> : isTrash ? <TrashVisual /> : <CleanBotVisual />}
      </div>
      <div className="project-overlay" />
      <div className="project-content">
        <div className="project-index-row"><span>{project.index}</span><span>{project.category}</span></div>
        <div className="project-mainrow">
          <div>
            <h3>{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>
          </div>
          <span className="card-arrow"><ArrowUpRight size={26} strokeWidth={1.4} /></span>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="tag-row project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
    </article>
  )
}

function RoboMasterVisual() {
  return (
    <div className="robomaster-visual">
      <div className="rm-photo"><img src="/assets/rmbc-event.jpg" alt="" /></div>
      <div className="rm-blueprint" aria-hidden="true">
        <div className="rm-ring ring-a" /><div className="rm-ring ring-b" />
        <div className="rm-axis axis-x" /><div className="rm-axis axis-y" />
        <div className="rm-node node-a">CHASSIS</div><div className="rm-node node-b">GIMBAL</div><div className="rm-node node-c">VISION</div>
        <div className="rm-route route-a" /><div className="rm-route route-b" /><div className="rm-route route-c" />
      </div>
      <div className="rm-code-stamp">RM / CTRL<br /><span>24 → 25</span></div>
    </div>
  )
}

function TrashVisual() {
  return (
    <div className="trash-visual">
      <div className="schematic-wrap"><img src="/assets/schematics/master-controller.png" alt="" /></div>
      <div className="board-outline board-a"><span>STM32F103</span></div>
      <div className="board-outline board-b"><span>CAN BUS</span></div>
      <div className="signal-path path-a"><i /><i /><i /></div>
      <div className="trash-label">CONTROL<br />NODE / 01</div>
    </div>
  )
}

function CleanBotVisual() {
  return (
    <div className="cleanbot-visual">
      <div className="map-grid" />
      <div className="coverage-route"><i /><i /><i /><i /><i /><i /></div>
      <div className="robot-puck"><Bot size={38} strokeWidth={1.35} /><span>BASE</span></div>
      <div className="lidar-pulse pulse-one" /><div className="lidar-pulse pulse-two" />
      <div className="robot-data"><span>SLAM / NAV2</span><b>LIVE PATH</b></div>
      <img className="lidar-cutout" src="/assets/lidar-a2.png" alt="" />
    </div>
  )
}

function ProjectDialog({ projectId, onClose }) {
  const trash = projectId === 'trash'
  const roboMaster = projectId === 'robomaster'
  const { containerRef, handleKeyDown } = useModalFocus(onClose)
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        ref={containerRef}
        className={`project-dialog ${roboMaster ? 'robomaster-dialog' : trash ? 'trash-dialog' : 'cleanbot-dialog'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        onKeyDown={handleKeyDown}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="dialog-header">
          <div><span className="eyebrow">PROJECT FILE / {roboMaster ? '01' : trash ? '02' : '03'}</span><span className="dialog-status"><i /> {roboMaster ? 'CONTROL SYSTEM' : trash ? 'DISTRIBUTED CONTROL' : 'ARCHIVED MATERIAL'}</span></div>
          <button className="dialog-close" onClick={onClose} aria-label="关闭项目详情"><X size={21} /></button>
        </header>
        {roboMaster ? <RoboMasterProjectDetail /> : trash ? <TrashProjectDetail /> : <CleanBotProjectDetail />}
      </section>
    </div>
  )
}

function TrashProjectDetail() {
  const [expanded, setExpanded] = useState(null)

  return (
    <div className="dialog-content trash-detail">
      <section className="trash-case-hero">
        <div className="trash-case-heading">
          <p className="eyebrow">SMART SORTING / DISTRIBUTED CONTROL / 2024.09 - 2025.08</p>
          <h2 id="project-dialog-title">智能垃圾<br />分类装置</h2>
          <p>负责嵌入式开发，主导主控板、两版可复制部署的 CAN 电机从机板、主控 / 从机固件、供电与调试，并参与传送带结构迭代。</p>
        </div>
        <dl className="trash-case-facts">
          <div><dt>ROLE</dt><dd>嵌入式 / 板级硬件</dd></div>
          <div><dt>LAYOUT</dt><dd>8 段独立传送带</dd></div>
          <div><dt>BUS</dt><dd>6 线主干 / CAN</dd></div>
          <div><dt>ITERATION</dt><dd>V2 PCB 体积 -45%</dd></div>
        </dl>
      </section>

      <section className="trash-case-section trash-operation-section">
        <header className="trash-section-heading">
          <span>01 / HARDWARE & DEMO</span>
          <div><h3>整机与运行记录</h3><p>内部硬件集成、顶部识别视角和前方输送视角。</p></div>
        </header>
        <div className="trash-operation-grid">
          <article className="trash-system-photo">
            <button type="button" onClick={() => setExpanded(trashSystemPhoto)} aria-label="放大查看整机内部硬件集成">
              <img src={trashSystemPhoto.image} alt={trashSystemPhoto.alt} />
              <span><ExternalLink size={15} /> 查看大图</span>
            </button>
            <div><p>{trashSystemPhoto.kicker}</p><h4>{trashSystemPhoto.title}</h4><span>树莓派视觉、供电降压、主控与线束集中在铝型材机架内。</span></div>
          </article>
          <div className="trash-video-pair">
            <article className="trash-video-card">
              <div className="trash-video-frame">
                <video controls playsInline preload="metadata" muted poster="/assets/trash-can/media/operation-top-poster.jpg">
                  <source src="/assets/trash-can/media/operation-top.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="trash-video-caption"><p>TOP VIEW / 00:11</p><h4>识别与投料</h4><span>识别界面、样品与入口传送带同框。</span></div>
            </article>
            <article className="trash-video-card">
              <div className="trash-video-frame">
                <video controls playsInline preload="metadata" muted poster="/assets/trash-can/media/operation-front-poster.jpg">
                  <source src="/assets/trash-can/media/operation-front.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="trash-video-caption"><p>FRONT VIEW / 00:26</p><h4>输送与落料</h4><span>观察样品经过传送带并进入下方分类箱。</span></div>
            </article>
          </div>
        </div>
      </section>

      <section className="trash-case-section trash-board-section">
        <header className="trash-section-heading">
          <span>02 / PCB ITERATION</span>
          <div><h3>板卡实物与原理图</h3><p>两版驱动板实物、主控板和驱动板图纸集中对照。</p></div>
        </header>
        <div className="trash-board-gallery">
          {trashBoardMedia.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`trash-board-media ${item.schematic ? 'schematic' : ''} ${item.id}`}
              onClick={() => setExpanded(item)}
              aria-label={`放大查看${item.title}`}
            >
              <img src={item.image} alt={item.alt} />
              <span><small>{item.kicker}</small><strong>{item.title}</strong><ExternalLink size={14} /></span>
            </button>
          ))}
        </div>
        <div className="trash-iteration-track" aria-label="传送带驱动板版本迭代">
          <div><span>V1</span><strong>N20 电机 / 双层板</strong></div>
          <ChevronRight aria-hidden="true" />
          <div><span>V2</span><strong>行星减速直流电机 / 四层板 / 体积 -45%</strong></div>
        </div>
      </section>

      <section className="trash-case-section trash-architecture-section">
        <header className="trash-section-heading">
          <span>03 / SYSTEM ARCHITECTURE</span>
          <div><h3>控制链路与帧结构</h3><p>系统总览、控制链、8 字节 CAN 帧与板卡职责。</p></div>
        </header>
        <article className="trash-architecture-panel">
          <div className="trash-architecture-meta">
            <div><span>INTERACTIVE SYSTEM VIEW</span><h4>总线化传送带控制系统</h4></div>
            <a href="/assets/trash-can/visualizations/smart-trash-can-tech.html" target="_blank" rel="noreferrer" aria-label="全屏查看总线化传送带控制系统"><ExternalLink size={16} /> 全屏查看</a>
          </div>
          <iframe
            src="/assets/trash-can/visualizations/smart-trash-can-tech.html"
            title="智能垃圾分类装置总线化控制系统"
            sandbox="allow-scripts"
            loading="lazy"
          />
        </article>
      </section>

      <section className="trash-case-section trash-work-section">
        <header className="trash-section-heading">
          <span>04 / IMPLEMENTATION</span>
          <div><h3>具体完成的工作</h3><p>从布线约束、协议打包到板级制造和整机联调。</p></div>
        </header>
        <div className="trash-work-grid">
          {trashProjectWork.map((item, index) => (
            <article key={item.title}>
              <div className="trash-work-top"><span>{String(index + 1).padStart(2, '0')}</span><b>{item.metric}</b></div>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
              <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      {expanded && <ImageLightbox item={expanded} onClose={() => setExpanded(null)} />}
    </div>
  )
}

function RoboMasterProjectDetail() {
  const [activeDiagramId, setActiveDiagramId] = useState(roboMasterDiagrams[0].id)
  const activeDiagram = roboMasterDiagrams.find((diagram) => diagram.id === activeDiagramId)

  return (
    <div className="dialog-content robomaster-detail">
      <section className="rm-case-hero">
        <div className="rm-case-heading">
          <p className="eyebrow">ROBOMASTER / ELECTRICAL CONTROL / 2023.09 - 2025.04</p>
          <h2 id="project-dialog-title">RoboMaster<br />机器人电控系统</h2>
          <p>参与 24 赛季哨兵；负责 24 赛季无人机云台与 25 赛季全向轮哨兵电控开发，并推进 25 赛季电控组建设与培养。</p>
        </div>
        <dl className="rm-case-facts">
          <div><dt>ROLE</dt><dd>24 无人机 / 25 哨兵电控</dd></div>
          <div><dt>PLATFORM</dt><dd>STM32F407 / FreeRTOS</dd></div>
          <div><dt>CONTROL</dt><dd>Pitch / Yaw + 全向轮</dd></div>
          <div><dt>TEAM</dt><dd>电控成员 2 → 7</dd></div>
        </dl>
      </section>

      <section className="rm-case-section rm-stage-section">
        <header className="rm-section-heading">
          <span>00 / RESPONSIBILITY</span>
          <div><h3>三段职责</h3><p>24 哨兵参与、24 无人机云台负责、25 全向轮哨兵整车电控负责。</p></div>
        </header>
        <div className="rm-stage-grid">
          {roboMasterStages.map((stage, index) => (
            <article key={stage.season}>
              <div className="rm-stage-top"><span>{String(index + 1).padStart(2, '0')}</span><b>{stage.role}</b></div>
              <p>{stage.season}</p>
              <h4>{stage.title}</h4>
              <span>{stage.body}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="rm-case-section rm-video-section">
        <header className="rm-section-heading">
          <span>01 / FIELD LOG</span>
          <div><h3>赛场与联调记录</h3><p>校内赛、无人机云台自稳和全向轮哨兵运动记录。</p></div>
        </header>
        <div className="rm-video-grid">
          <article className="rm-video-card rm-video-featured">
            <div className="rm-video-frame">
              <iframe
                src="https://player.bilibili.com/player.html?bvid=BV1dG411y7zq&page=1&high_quality=1&danmaku=0&autoplay=0"
                title="RMBC 校内赛比赛视频"
                scrolling="no"
                frameBorder="0"
                allow="fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="rm-video-caption">
              <p>2023 / RMBC 校内赛</p>
              <h4>比赛现场记录</h4>
              <a href="https://www.bilibili.com/video/BV1dG411y7zq/" target="_blank" rel="noreferrer">打开 Bilibili <ExternalLink size={13} /></a>
            </div>
          </article>
          <div className="rm-local-video-stack">
            <article className="rm-video-card">
              <div className="rm-video-frame">
                <video controls playsInline preload="metadata" muted poster="/assets/robomaster/media/drone-gimbal-poster.jpg">
                  <source src="/assets/robomaster/media/drone-gimbal-stabilization.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="rm-video-caption"><p>24 赛季无人机</p><h4>Pitch / Yaw 云台自稳</h4><span>手动扰动机架时的姿态保持记录。</span></div>
            </article>
            <article className="rm-video-card">
              <div className="rm-video-frame">
                <video controls playsInline preload="metadata" muted poster="/assets/robomaster/media/sentinel-omni-poster.jpg">
                  <source src="/assets/robomaster/media/sentinel-omni-motion.webm" type="video/webm" />
                  <source src="/assets/robomaster/media/sentinel-omni-motion.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="rm-video-caption"><p>25 赛季全向轮哨兵</p><h4>底盘运动联调</h4><span>整车在室内走廊进行全向移动测试。</span></div>
            </article>
          </div>
        </div>
      </section>

      <section className="rm-case-section rm-diagram-section">
        <header className="rm-section-heading">
          <span>02 / SYSTEM MAP</span>
          <div><h3>控制系统拆解</h3><p>五张图分别展开整车数据、消息架构、运动控制与任务调度。</p></div>
        </header>
        <div className="rm-diagram-tabs" role="tablist" aria-label="RoboMaster 系统图">
          {roboMasterDiagrams.map((diagram) => (
            <button
              key={diagram.id}
              id={`rm-tab-${diagram.id}`}
              className={activeDiagramId === diagram.id ? 'active' : ''}
              type="button"
              role="tab"
              aria-selected={activeDiagramId === diagram.id}
              aria-controls="rm-diagram-panel"
              onClick={() => setActiveDiagramId(diagram.id)}
            >
              <span>{diagram.index}</span>{diagram.label}
            </button>
          ))}
        </div>
        <article
          id="rm-diagram-panel"
          className="rm-diagram-panel"
          role="tabpanel"
          aria-labelledby={`rm-tab-${activeDiagram.id}`}
        >
          <div className="rm-diagram-meta">
            <div><span>SYSTEM VIEW / {activeDiagram.index}</span><h4>{activeDiagram.title}</h4><p>{activeDiagram.description}</p></div>
            <a href={activeDiagram.src} target="_blank" rel="noreferrer" aria-label={`全屏查看${activeDiagram.title}`}><ExternalLink size={16} /> 全屏查看</a>
          </div>
          <iframe
            key={activeDiagram.id}
            src={activeDiagram.src}
            title={activeDiagram.title}
            sandbox="allow-scripts"
            loading="lazy"
          />
        </article>
      </section>

      <section className="rm-case-section rm-work-section">
        <header className="rm-section-heading">
          <span>03 / IMPLEMENTATION</span>
          <div><h3>具体完成的工作</h3><p>从实时控制、通信架构到团队开发方式。</p></div>
        </header>
        <div className="rm-work-grid">
          {roboMasterWork.map((item, index) => (
            <article key={item.title}>
              <div className="rm-work-top"><span>{String(index + 1).padStart(2, '0')}</span><b>{item.metric}</b></div>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
              <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function CleanBotProjectDetail() {
  const [activeDiagramId, setActiveDiagramId] = useState(cleanBotDiagrams[0].id)
  const [expanded, setExpanded] = useState(null)
  const activeDiagram = cleanBotDiagrams.find((diagram) => diagram.id === activeDiagramId)

  return (
    <div className="dialog-content cleanbot-detail">
      <div className="dialog-hero-copy">
        <p className="eyebrow">AUTONOMOUS ROBOT / 2025.09 - 2026.01</p>
        <h2 id="project-dialog-title">CleanBot 双全智能扫地机器人</h2>
        <p>主导主控 PCB、STM32 下位机、ROS 2 上位机与上下位机通信，并在 Gazebo 中迭代自动覆盖清扫算法。</p>
      </div>

      <section className="cleanbot-case-section cleanbot-demo-section">
        <header className="cleanbot-section-heading">
          <span>01 / DEMOS</span>
          <div><h3>实机与仿真演示</h3><p>实机视频记录整机运行，Gazebo 演示用于算法测试与迭代。</p></div>
        </header>
        <div className="cleanbot-demo-grid">
          <article className="cleanbot-media-panel">
            <div className="cleanbot-media-top"><span>REAL ROBOT / BILIBILI</span><a href="https://www.bilibili.com/video/BV1bbvaB4EmE/" target="_blank" rel="noreferrer">打开原始页面 <ExternalLink size={14} /></a></div>
            <iframe
              src="https://player.bilibili.com/player.html?bvid=BV1bbvaB4EmE&page=1&high_quality=1&danmaku=0"
              title="CleanBot 实机运行演示"
              scrolling="no"
              frameBorder="0"
              allowFullScreen
            />
            <div className="cleanbot-media-caption"><h4>实机运行演示</h4><p>公开项目视频，展示机器人实机运行与系统联调结果。</p></div>
          </article>
          <article className="cleanbot-media-panel simulation">
            <div className="cleanbot-media-top"><span>GAZEBO / SIMULATION</span><span>02:43</span></div>
            <video controls playsInline preload="metadata" poster="/assets/cleanbot/media/simulation-demo-poster.jpg">
              <source src="/assets/cleanbot/media/simulation-demo.mp4" type="video/mp4" />
            </video>
            <div className="cleanbot-media-caption"><h4>仿真环境运行</h4><p>在 Gazebo 场景中验证控制界面、导航行为与算法流程。</p></div>
          </article>
        </div>
      </section>

      <section className="cleanbot-case-section cleanbot-architecture-section">
        <header className="cleanbot-section-heading">
          <span>02 / ARCHITECTURE</span>
          <div><h3>从规划到执行</h3><p>切换查看系统总链路、覆盖规划、ROS 2、STM32 与通信协议。</p></div>
        </header>
        <div className="cleanbot-diagram-browser">
          <div className="cleanbot-diagram-tabs" role="tablist" aria-label="CleanBot 系统架构图">
            {cleanBotDiagrams.map((diagram) => (
              <button
                key={diagram.id}
                type="button"
                role="tab"
                aria-selected={diagram.id === activeDiagramId}
                onClick={() => setActiveDiagramId(diagram.id)}
              >
                <span>{diagram.number}</span>
                <strong>{diagram.title}</strong>
              </button>
            ))}
          </div>
          <div className="cleanbot-diagram-content" role="tabpanel">
            <button type="button" className="cleanbot-diagram-stage" onClick={() => setExpanded(activeDiagram)} aria-label={`放大查看${activeDiagram.title}`}>
              <img src={activeDiagram.image} alt={activeDiagram.alt} />
              <span><ExternalLink size={14} /> 查看大图</span>
            </button>
            <div className="cleanbot-diagram-copy">
              <div><span>{activeDiagram.kicker}</span><h4>{activeDiagram.title}</h4></div>
              <p>{activeDiagram.summary}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cleanbot-case-section cleanbot-work-section">
        <header className="cleanbot-section-heading">
          <span>03 / SYSTEM WORK</span>
          <div><h3>三个关键层级</h3><p>硬件实时执行、上下位机通信和自主移动共同构成完整系统。</p></div>
        </header>
        <div className="result-grid cleanbot-result-grid">
          <article><Cpu size={21} /><span>REALTIME LAYER</span><h3>STM32F407 + FreeRTOS</h3><p>管理电机、编码器、IMU、传感器和 USB 通信任务。</p></article>
          <article><Radio size={21} /><span>BRIDGE</span><h3>USB 二进制协议</h3><p>通过帧头、序号、CRC、ACK 与心跳连接上下位机。</p></article>
          <article><Compass size={21} /><span>AUTONOMY</span><h3>ROS 2 / Nav2</h3><p>集成建图、定位、导航与地图驱动的覆盖路径规划。</p></article>
        </div>
      </section>

      {expanded && <ImageLightbox item={expanded} onClose={() => setExpanded(null)} />}
    </div>
  )
}

function ImageLightbox({ item, onClose }) {
  const { containerRef, handleKeyDown } = useModalFocus(onClose)
  return (
    <div className="image-lightbox" role="presentation" onMouseDown={onClose}>
      <div
        ref={containerRef}
        className="lightbox-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="schematic-dialog-title"
        onKeyDown={handleKeyDown}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div><span>{item.kicker}</span><h3 id="schematic-dialog-title">{item.title}</h3></div>
        <button onClick={onClose} aria-label="关闭图片预览"><X size={20} /></button>
        <img src={item.image} alt={item.alt ?? item.title} />
      </div>
    </div>
  )
}

function MobileMenu({ onClose }) {
  const { containerRef, handleKeyDown } = useModalFocus(onClose)
  const navigate = (id) => {
    onClose()
    window.setTimeout(() => scrollTo(id), 10)
  }
  return (
    <div ref={containerRef} className="mobile-menu" role="dialog" aria-modal="true" aria-label="导航菜单" onKeyDown={handleKeyDown}>
      <div className="mobile-menu-header"><span className="brand-mark">LZ</span><button onClick={onClose} aria-label="关闭导航菜单"><X size={25} /></button></div>
      <nav>
        {[...navItems, { label: '联系', target: 'contact' }].map((item, index) => <button key={item.target} onClick={() => navigate(item.target)}><span>0{index + 1}</span>{item.label}<ArrowUpRight size={20} /></button>)}
      </nav>
    </div>
  )
}

export default App
