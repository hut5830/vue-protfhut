<template>
    <div class="page">
        <!-- Navigation -->
        <header class="nav" :class="{ 'nav--solid': scrolled }">
            <div class="wrap nav__inner">
                <a href="#top" class="nav__brand" aria-label="กลับขึ้นด้านบน">
                    <span class="nav__mark">TC</span>
                    <span class="nav__name">Tatchakorn C.</span>
                </a>
                <nav class="nav__links" aria-label="เมนูหลัก">
                    <a href="#experience">ประสบการณ์</a>
                    <a href="#projects">ผลงาน</a>
                    <a href="#skills">ทักษะ</a>
                    <a href="#contact">ติดต่อ</a>
                </nav>
                <a :href="RESUME_TH" target="_blank" rel="noopener" class="btn btn--small btn--ghost">Resume</a>
            </div>
        </header>

        <main id="top">
            <!-- Hero -->
            <section class="hero wrap">
                <div class="hero__text">
                    <p class="hero__hello reveal" style="--d: 0ms">สวัสดีครับ ผมชื่อฮัท</p>
                    <h1 class="hero__name reveal" style="--d: 80ms">Tatchakorn<br />Chomyong</h1>
                    <p class="hero__role reveal" style="--d: 160ms">
                        Software Developer ทำงานแบบ full-stack ทั้ง API, เว็บ และฐานข้อมูล ตั้งแต่ออกแบบจนขึ้น production
                        ประสบการณ์ {{ experience }} ใน logistics, กฎหมาย, อสังหาฯ และประกันภัย
                    </p>
                    <div class="hero__actions reveal" style="--d: 240ms">
                        <a href="#projects" class="btn btn--lamp">ดูผลงาน</a>
                        <a :href="RESUME_TH" target="_blank" rel="noopener" class="btn btn--ghost">Resume (TH)</a>
                        <a :href="RESUME_EN" target="_blank" rel="noopener" class="btn btn--ghost">Resume (EN)</a>
                        <a :href="GITHUB" target="_blank" rel="noopener" class="btn btn--icon" aria-label="GitHub">
                            <GithubOutlined />
                        </a>
                    </div>
                </div>

                <div class="hero__side reveal" style="--d: 320ms">
                    <img src="/image/436464547_25506951142252229_7027954772834418892_n.jpg" alt="Tatchakorn Chomyong"
                        class="hero__photo" width="220" height="220" />
                    <dl class="now">
                        <div class="now__row">
                            <dt>ตอนนี้ทำงานที่</dt>
                            <dd>SCGJWD <span>Software Developer</span></dd>
                        </div>
                        <div class="now__row">
                            <dt>ประสบการณ์ทำงาน</dt>
                            <dd>{{ experience }} <span>3 บริษัท, ระบบที่ใช้งานจริง {{ programs.length || 7 }} ระบบ</span></dd>
                        </div>
                    </dl>
                </div>
            </section>

            <!-- Experience -->
            <section id="experience" class="section wrap">
                <div class="section__head">
                    <h2>ประสบการณ์ทำงาน</h2>
                    <p>รวม {{ experience }} เริ่มงานแรก พฤษภาคม 2566</p>
                </div>
                <ol class="timeline">
                    <li v-for="job in jobs" :key="job.company" class="timeline__item"
                        :style="{ '--c': job.color }">
                        <div class="timeline__when">{{ job.period }}</div>
                        <div class="timeline__body">
                            <h3>{{ job.company }}</h3>
                            <p class="timeline__role">{{ job.role }}</p>
                            <ul>
                                <li v-for="w in job.work" :key="w">{{ w }}</li>
                            </ul>
                        </div>
                    </li>
                </ol>
            </section>

            <!-- Projects -->
            <section id="projects" class="section wrap">
                <div class="section__head">
                    <h2>ผลงานที่เคยพัฒนา</h2>
                    <p>ระบบที่ใช้งานจริงในองค์กร กดที่การ์ดเพื่อดูรายละเอียดและเทคโนโลยีที่ใช้</p>
                </div>

                <div class="filters" role="tablist" aria-label="กรองตามบริษัท">
                    <button v-for="f in filters" :key="f.key" role="tab" :aria-selected="filter === f.key"
                        class="filter" :class="{ 'filter--on': filter === f.key }" @click="filter = f.key">
                        {{ f.name }}
                        <span class="filter__count">{{ countOf(f.key) }}</span>
                    </button>
                </div>

                <div v-if="loadError" class="state">
                    <p>โหลดข้อมูลผลงานไม่สำเร็จ ตรวจสอบการเชื่อมต่อแล้วลองใหม่</p>
                    <button class="btn btn--ghost" @click="loadProfile">โหลดอีกครั้ง</button>
                </div>

                <div v-else class="grid">
                    <template v-if="loading">
                        <div v-for="n in 3" :key="n" class="card card--skeleton" aria-hidden="true"></div>
                    </template>
                    <template v-else>
                    <button v-for="p in visiblePrograms" :key="p.ID_Auto" class="card"
                        :class="{ 'card--feature': p.type === 'side' }"
                        :style="{ '--c': companyOf(p.type).color }" @click="openProject(p)">
                        <template v-if="p.type === 'side'">
                            <div class="feature__media">
                                <img :src="p.Program_Image" alt="" width="1440" height="860" />
                            </div>
                            <div class="feature__body">
                                <div class="feature__status">
                                    <span class="status"><span class="status__dot"></span>กำลังพัฒนา</span>
                                    <span v-if="desksideMeta.version" class="feature__meta">
                                        {{ desksideMeta.version }}<template v-if="desksideMeta.updated">,
                                            อัปเดตล่าสุด{{ desksideMeta.updated }}</template>
                                    </span>
                                </div>
                                <span class="card__company">{{ companyOf(p.type).name }}, open source</span>
                                <h3 class="feature__title">{{ p.Program_Name }}</h3>
                                <p class="feature__desc">{{ p.tagline }}</p>
                                <div class="chips">
                                    <span v-for="d in p.details" :key="d.User_Detail" class="chip">{{ d.User_Detail }}</span>
                                </div>
                                <span class="card__more">ดูรายละเอียดและ workflow</span>
                            </div>
                        </template>
                        <template v-else>
                            <div class="card__media">
                                <img :src="p.Program_Image" alt="" loading="lazy" @error="onImgError" />
                            </div>
                            <div class="card__body">
                                <span class="card__company">{{ companyOf(p.type).name }}</span>
                                <h3 class="card__title">{{ p.Program_Name }}</h3>
                                <p class="card__desc">{{ p.Program_Description }}</p>
                            </div>
                            <span class="card__more">ดูรายละเอียด</span>
                        </template>
                    </button>
                    </template>
                </div>
            </section>

            <!-- Skills -->
            <section id="skills" class="section wrap">
                <div class="section__head">
                    <h2>ทักษะและเครื่องมือ</h2>
                    <p>สิ่งที่ใช้ทำงานจริงในโปรเจกต์ด้านบน</p>
                </div>
                <dl class="skills">
                    <div v-for="g in skills" :key="g.group" class="skills__row">
                        <dt>{{ g.group }}</dt>
                        <dd>
                            <span v-for="s in g.items" :key="s" class="chip">{{ s }}</span>
                        </dd>
                    </div>
                </dl>
            </section>

            <!-- Contact -->
            <section id="contact" class="contact">
                <div class="wrap contact__inner">
                    <div>
                        <h2 class="contact__title">คุยเรื่องงานกันได้</h2>
                        <p class="contact__text">สนใจงาน Full-stack ที่ได้แก้ปัญหาจริงและได้เรียนรู้ของใหม่ ติดต่อช่องทางไหนก็ได้ครับ</p>
                    </div>
                    <ul v-if="profile" class="contact__list">
                        <li>
                            <MailOutlined />
                            <a :href="`mailto:${profile.Email}`">{{ profile.Email }}</a>
                        </li>
                        <li>
                            <PhoneOutlined />
                            <a :href="`tel:${profile.Phone}`">{{ formatPhone(profile.Phone) }}</a>
                        </li>
                        <li>
                            <MessageOutlined />
                            <a :href="`https://line.me/ti/p/~${profile.Line}`" target="_blank" rel="noopener">LINE: {{
                                profile.Line }}</a>
                        </li>
                        <li>
                            <FacebookOutlined />
                            <a href="https://www.facebook.com/SaHott/" target="_blank" rel="noopener">{{
                                profile.Facebook }}</a>
                        </li>
                        <li>
                            <GithubOutlined />
                            <a :href="GITHUB" target="_blank" rel="noopener">github.com/hut5830</a>
                        </li>
                        <li>
                            <FilePdfOutlined />
                            <span>
                                <a :href="RESUME_TH" target="_blank" rel="noopener">Resume (TH)</a>
                                <span class="sep">/</span>
                                <a :href="RESUME_EN" target="_blank" rel="noopener">Resume (EN)</a>
                            </span>
                        </li>
                    </ul>
                    <ul v-else class="contact__list">
                        <li v-for="n in 4" :key="n" class="line-skeleton" aria-hidden="true"></li>
                    </ul>
                </div>
            </section>
        </main>

        <footer class="footer wrap">
            <p>© {{ new Date().getFullYear() }} Tatchakorn Chomyong</p>
            <p>หน้า portfolio นี้ออกแบบด้วย AI (Claude Code) สร้างด้วย Nuxt, Vue และ Tailwind CSS ฐานข้อมูล TiDB deploy บน Vercel</p>
        </footer>

        <!-- Project detail dialog -->
        <Teleport to="body">
            <div v-if="active" class="dialog" role="dialog" aria-modal="true" :aria-label="active.Program_Name"
                @click.self="closeProject">
                <div class="dialog__panel" :style="{ '--c': companyOf(active.type).color }">
                    <button ref="closeBtn" class="dialog__close" aria-label="ปิด" @click="closeProject">
                        <CloseOutlined />
                    </button>
                    <div class="dialog__label">
                        <span class="card__company">{{ companyOf(active.type).name }}</span>
                        <span v-if="active.type === 'side'" class="status"><span class="status__dot"></span>กำลังพัฒนา
                            <template v-if="desksideMeta.version">{{ desksideMeta.version }}</template></span>
                    </div>
                    <h3 class="dialog__title">{{ active.Program_Name }}</h3>
                    <img v-if="active.links" :src="active.Program_Image" class="dialog__shot"
                        alt="หน้าจอ Deskside Office: agent นั่งทำงานที่โต๊ะ และมีการ์ดขออนุญาตรันคำสั่ง" />
                    <p class="dialog__desc">{{ active.Program_Description }}</p>

                    <template v-if="active.workflow">
                        <h4 class="dialog__sub">งานหนึ่งชิ้นทำงานอย่างไร</h4>
                        <ol class="wf">
                            <li v-for="step in active.workflow" :key="step.name">
                                <strong>{{ step.name }}</strong>
                                <span>{{ step.text }}</span>
                            </li>
                        </ol>
                        <figure class="wf__shot">
                            <img src="/images/deskside/web-to-team.th.webp" width="2400" height="2096" loading="lazy"
                                alt="งานหนึ่งชิ้นจากแถวในหน้า task tracker ผ่าน Chrome extension ไปเป็นการ์ดบนบอร์ด จนถึงโต๊ะของ agent" />
                            <figcaption>หน้าจอจริงของงานหนึ่งชิ้น ตั้งแต่แถวในหน้า task tracker ผ่าน Chrome extension
                                และบอร์ดงาน จนถึงโต๊ะของ agent</figcaption>
                        </figure>
                    </template>

                    <h4 class="dialog__sub">เทคโนโลยีและหน้าที่ในระบบ</h4>
                    <ul v-if="detailLoading" class="dialog__details">
                        <li v-for="n in 3" :key="n" class="line-skeleton" aria-hidden="true"></li>
                    </ul>
                    <ul v-else-if="details.length" class="dialog__details">
                        <li v-for="d in details" :key="d.row_num">
                            <strong>{{ d.User_Detail }}</strong>
                            <span>{{ d.User_Description }}</span>
                        </li>
                    </ul>
                    <p v-else class="dialog__empty">ยังไม่มีรายละเอียดเพิ่มเติมของระบบนี้</p>

                    <div v-if="active.links" class="dialog__actions">
                        <a :href="active.links.repo" target="_blank" rel="noopener" class="btn btn--lamp">
                            <GithubOutlined /> ดูโค้ดบน GitHub
                        </a>
                        <a :href="active.links.download" target="_blank" rel="noopener" class="btn btn--ghost">
                            <WindowsOutlined /> ดาวน์โหลดสำหรับ Windows
                        </a>
                    </div>
                    <button v-if="demoOf(active.ID_Auto) !== null" class="btn btn--lamp"
                        @click="demoId = demoOf(active.ID_Auto)">
                        เปิดตัวอย่างการทำงาน
                    </button>
                </div>
            </div>
        </Teleport>

        <a-modal :open="demoId !== null" width="750px" :footer="null" @cancel="demoId = null"
            title="ตัวอย่างการทำงานบางส่วนของระบบ (ข้อมูลจำลอง)">
            <ExamJobsMaps v-if="demoId === 0" />
            <Caldebt v-if="demoId === 1" />
            <UserEncrypt v-if="demoId === 2" />
            <JJSaleAsset v-if="demoId === 3" />
            <WInsurance v-if="demoId === 4" />
        </a-modal>

        <AI />
        <Analytics />
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { Analytics } from '@vercel/analytics/nuxt'
import {
    GithubOutlined, WindowsOutlined, MailOutlined, PhoneOutlined, MessageOutlined, FacebookOutlined,
    FilePdfOutlined, CloseOutlined,
} from '@ant-design/icons-vue'
import { ExamJobsMaps } from '#components'
import Caldebt from '~/components/ExamJobs/Caldebt.vue'
import UserEncrypt from '~/components/ExamJobs/UserEncrypt.vue'
import JJSaleAsset from '~/components/ExamJobs/JJSaleAsset.vue'
import WInsurance from '~/components/ExamJobs/WInsurance.vue'

useHead({
    title: 'Tatchakorn Chomyong | Software Developer',
    htmlAttrs: { lang: 'th' },
    meta: [
        { name: 'color-scheme', content: 'dark' },
        { name: 'theme-color', content: '#0f1830' },
        { name: 'description', content: 'Portfolio ของ Tatchakorn Chomyong Software Developer (full-stack) และผู้สร้าง Deskside Office' },
    ],
})

const GITHUB = 'https://github.com/hut5830'
const DESKSIDE_REPO = 'https://github.com/hut5830/deskside-office'
const RESUME_TH = 'https://drive.google.com/file/d/14aHjxkb_sALyWH-uzY7Fp8LDloXQa_n6/view?usp=sharing'
const RESUME_EN = 'https://drive.google.com/file/d/1CV6HzUMokevh34UzJLK_x6nDJqcLzExX/view?usp=sharing'
const CAREER_START = new Date('2023-05-22')

// ---------- Static content ----------
const companies: Record<string, { name: string; color: string }> = {
    '3': { name: 'SCGJWD', color: '#ff6b6b' },
    '2': { name: 'PTT Digital', color: '#38bdf8' },
    '1': { name: 'JMT Network Services', color: '#6ea2ff' },
    side: { name: 'Side project', color: '#ffc845' },
}
const companyOf = (type: string | number) => companies[String(type)] ?? { name: '', color: '#9aa6c4' }

const filters = [
    { key: 'all', name: 'ทั้งหมด' },
    { key: '3', name: 'SCGJWD' },
    { key: '2', name: 'PTT Digital' },
    { key: '1', name: 'JMT' },
    { key: 'side', name: 'Side project' },
]

const jobs = [
    {
        company: 'SCGJWD', color: '#ff6b6b', period: 'ม.ค. 2569 – ปัจจุบัน', role: 'Software Developer',
        work: [
            'ระบบบริหารลานจอดรถ Isuzu 3 ไซต์ พัฒนาทั้ง API และเว็บ ตั้งแต่รถเข้าลานจนรถออกลาน',
            'ย้ายฐานข้อมูลจาก MSSQL ไป PostgreSQL พร้อมทำ ETL ข้อมูลเก่า',
            'แก้ปัญหาบน production เช่น WAF บล็อก request ใหญ่, WebSocket proxy และรายงานที่ timeout',
        ],
    },
    {
        company: 'PTT Digital', color: '#38bdf8', period: '2568 – ม.ค. 2569', role: 'Backend Developer',
        work: ['PTT Logistics: ติดตามรถขนส่งแบบ realtime และย้อนหลังรายวัน ทำงานร่วมกับอุปกรณ์ในรถ'],
    },
    {
        company: 'JMT Network Services', color: '#6ea2ff', period: 'พ.ค. 2566 – 2568', role: 'Full-stack Developer',
        work: [
            'Tracking: ติดตามงานบนแผนที่ อนุมัติผล และ dashboard รายเดือน',
            'กฎหมาย คำนวณหนี้สิน: ตารางผ่อนชำระและออกเอกสาร PDF',
            'UserMonitor, JJ Properties และ Waijai ประกันภัย (back office)',
        ],
    },
]

// Deskside Office sits in the projects grid next to the work systems (it is not in the database)
const desksideProject = {
    ID_Auto: 0,
    type: 'side',
    Program_Name: 'Deskside Office',
    Program_Image: '/images/deskside/office.th.jpg',
    tagline: 'แอปที่ให้ Claude Code agents ทำงานเป็นทีมในออฟฟิศจำลองแบบ isometric สั่งงาน ดู diff และอนุมัติคำสั่งก่อนรันได้จากหน้าจอเดียว ออกแบบและพัฒนาเองทั้งหมด',
    Program_Description: 'แอปที่ให้ Claude Code agents ทำงานเป็นทีมในออฟฟิศจำลองแบบ isometric ออกแบบและพัฒนาเองทั้งหมด เปิดเป็น open source (MIT)\n'
        + '- สั่งงาน ดู diff และอนุมัติคำสั่งก่อนรันได้จากหน้าจอเดียว\n'
        + '- tech lead แตกงานใหญ่ QA ตรวจงานก่อนถึงมือเรา และ undo งานทั้งชิ้นได้ในคลิกเดียว\n'
        + '- Chrome extension ดึงงานจาก task tracker เข้าบอร์ดอัตโนมัติ และส่งสรุปกลับไปที่หน้างาน\n'
        + '- ใช้มือถือเป็นรีโมต รองรับ 9 ภาษา และมี installer สำหรับ Windows',
    links: { repo: DESKSIDE_REPO, download: `${DESKSIDE_REPO}/releases/latest` },
    workflow: [
        { name: 'รับงาน', text: 'Chrome extension ดึงงานจาก task tracker เข้ากล่องงานทุกเช้า หรือคลิกที่เพื่อนร่วมทีมแล้วพิมพ์สั่งเอง' },
        { name: 'วางแผน', text: 'AI เสนอว่าใครทำ งานใหญ่แค่ไหน ทำอะไรก่อน tech lead แตกงานใหญ่ และเราย้ายการ์ดบนบอร์ดเองได้' },
        { name: 'ลงมือ', text: 'agent เขียนแผนให้เราอนุมัติก่อนแตะไฟล์ และยกมือขออนุญาตก่อนรันคำสั่งใหม่ พร้อมแจ้งเตือนไปที่มือถือ' },
        { name: 'ตรวจ', text: 'รันเทสต์หลังทุกการแก้ไข QA ตรวจก่อนถึงมือเรา แล้วเราอ่าน diff เพื่ออนุมัติ ส่งกลับ หรือ undo ทั้งงาน' },
        { name: 'ปิดงาน', text: 'วางสรุปงานกลับในช่องคอมเมนต์ของหน้างานให้เรากดส่ง และกรอก log work ให้อัตโนมัติ' },
    ],
    details: [
        { User_Detail: 'Node.js', User_Description: 'server ที่รันและคุม Claude Code agents หลายตัวพร้อมกันในโฟลเดอร์โปรเจกต์จริง' },
        { User_Detail: 'three.js', User_Description: 'ออฟฟิศ 2.5D และ 3D ที่ agent แต่ละตัวเป็นตัวละครนั่งโต๊ะ เดินด้วย WASD กด E เพื่อสั่งงาน' },
        { User_Detail: 'MCP', User_Description: 'ระบบขออนุญาตก่อนรันคำสั่งใหม่ อนุมัติได้ทั้งบนจอและบนมือถือ' },
        { User_Detail: 'Claude Code', User_Description: 'แบ่งบทบาท tech lead, QA และเลือกโมเดลตามงานเพื่อคุมค่าใช้จ่าย' },
        { User_Detail: 'Chrome Extension', User_Description: 'สอน AI อ่านหน้า task tracker ครั้งเดียว แล้วดึงงานเข้าบอร์ดทุกเช้า' },
        { User_Detail: 'PWA', User_Description: 'ใช้มือถือเป็นรีโมตผ่าน QR code บน Wi-Fi หรือ Tailscale' },
    ].map((d, i) => ({ ...d, row_num: i + 1 })),
}

const skills = [
    { group: 'Frontend', items: ['Vue.js', 'Nuxt', 'Pinia', 'TypeScript', 'Vuetify 2 และ 3', 'Ant Design', 'Nuxt UI', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Node.js', 'Express', 'REST API', 'Socket.IO', 'JavaScript'] },
    { group: 'ฐานข้อมูล', items: ['PostgreSQL', 'MySQL', 'MSSQL', 'MongoDB', 'Redis'] },
    { group: 'DevOps และ Cloud', items: ['Docker', 'Kubernetes', 'AWS (WAF, RDS)', 'Vercel', 'Git'] },
    { group: 'AI tooling', items: ['Claude Code', 'MCP', 'AI agents'] },
]

// ---------- Experience ----------
const experience = computed(() => {
    const now = new Date()
    let months = (now.getFullYear() - CAREER_START.getFullYear()) * 12 + (now.getMonth() - CAREER_START.getMonth())
    if (now.getDate() < CAREER_START.getDate()) months--
    const y = Math.floor(months / 12)
    const m = months % 12
    return m ? `${y} ปี ${m} เดือน` : `${y} ปี`
})

// ---------- Data ----------
const profile = ref<any>(null)
const programs = ref<any[]>([])
const loading = ref(true)
const loadError = ref(false)
const pinCode = ref('')
const filter = ref('all')

// Deskside always first, then work systems from the current job back
const TYPE_ORDER = ['side', '3', '2', '1']
const allPrograms = computed(() => {
    const list = programs.value.length ? [...programs.value, desksideProject] : []
    return list.sort((a, b) =>
        TYPE_ORDER.indexOf(String(a.type)) - TYPE_ORDER.indexOf(String(b.type)) || b.ID_Auto - a.ID_Auto)
})
const visiblePrograms = computed(() =>
    filter.value === 'all' ? allPrograms.value : allPrograms.value.filter(p => String(p.type) === filter.value))
const countOf = (key: string) =>
    key === 'all' ? allPrograms.value.length : allPrograms.value.filter(p => String(p.type) === key).length

async function loadProfile() {
    loading.value = true
    loadError.value = false
    try {
        const me: any[] = await $fetch('/api/portfolio/mySelf', { method: 'POST', body: { Username: 'Hut5830' } })
        profile.value = me[0] ?? null
        pinCode.value = profile.value?.PinCode ?? ''
        programs.value = await $fetch('/api/portfolio/mySelfPrograms', { method: 'POST', body: { PinCode: pinCode.value } })
    } catch {
        loadError.value = true
    } finally {
        loading.value = false
    }
}

// ---------- Project dialog ----------
const active = ref<any>(null)
const details = ref<any[]>([])
const detailLoading = ref(false)
const closeBtn = ref<HTMLButtonElement | null>(null)
const demoId = ref<number | null>(null)
let lastFocus: HTMLElement | null = null

// Demo components exist for the first five JMT systems (ID_Auto 1–5)
const demoOf = (id: number) => (id >= 1 && id <= 5 ? id - 1 : null)

async function openProject(p: any) {
    lastFocus = document.activeElement as HTMLElement
    active.value = p
    details.value = []
    detailLoading.value = true
    document.body.style.overflow = 'hidden'
    await nextTick()
    closeBtn.value?.focus()
    if (p.details) {
        details.value = p.details
        detailLoading.value = false
        return
    }
    try {
        details.value = await $fetch('/api/portfolio/mySelfDetail', {
            method: 'POST',
            body: { ID_Auto: p.ID_Auto, PinCode: pinCode.value },
        })
    } catch {
        details.value = []
    } finally {
        detailLoading.value = false
    }
}
function closeProject() {
    active.value = null
    document.body.style.overflow = ''
    lastFocus?.focus()
}

// ---------- Helpers ----------
function onImgError(e: Event) {
    const img = e.target as HTMLImageElement
    if (!img.src.endsWith('/images/projects/placeholder.svg')) img.src = '/images/projects/placeholder.svg'
}
const formatPhone = (p: string) => (p?.length === 10 ? `${p.slice(0, 3)}-${p.slice(3, 6)}-${p.slice(6)}` : p)

const scrolled = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 24 }
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && active.value && demoId.value === null) closeProject() }

// Latest release and last push of the Deskside repo, to show it is under active development
const desksideMeta = ref<{ version: string; updated: string }>({ version: '', updated: '' })
function daysAgo(iso: string) {
    const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000)
    if (days <= 0) return ' วันนี้'
    if (days === 1) return ' เมื่อวาน'
    if (days < 30) return ` ${days} วันที่แล้ว`
    return ` ${new Date(iso).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' })}`
}
async function loadDesksideMeta() {
    const api = 'https://api.github.com/repos/hut5830/deskside-office'
    try {
        const [release, repo]: any[] = await Promise.all([$fetch(`${api}/releases/latest`), $fetch(api)])
        desksideMeta.value = { version: release?.tag_name ?? '', updated: repo?.pushed_at ? daysAgo(repo.pushed_at) : '' }
    } catch {
        // GitHub unavailable or rate limited: the card still shows "กำลังพัฒนา"
    }
}

onMounted(() => {
    loadDesksideMeta()
    loadProfile()
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
/* ---------- Layout ---------- */
.wrap {
    width: 100%;
    max-width: 1120px;
    margin: 0 auto;
    padding: 0 24px;
}

.section {
    padding: 112px 24px 0;
}

.section__head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px 32px;
    margin-bottom: 40px;
}

.section__head h2 {
    font-size: clamp(1.75rem, 3vw, 2.25rem);
    font-weight: 700;
    line-height: 1.25;
}

.section__head p {
    color: var(--mute);
    max-width: 52ch;
}

/* ---------- Buttons & chips ---------- */
.btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 44px;
    padding: 0 20px;
    border-radius: 10px;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 0.95rem;
    border: 1px solid transparent;
    cursor: pointer;
    transition: background-color .15s, border-color .15s, color .15s;
    text-decoration: none;
    white-space: nowrap;
}

.btn--lamp {
    background: var(--lamp);
    color: var(--ink);
}

.btn--lamp:hover {
    background: #ffd46b;
    color: var(--ink);
}

.btn--ghost {
    border-color: var(--line);
    color: var(--paper);
    background: transparent;
}

.btn--ghost:hover {
    border-color: var(--lamp);
    color: var(--lamp);
}

.btn--icon {
    width: 44px;
    padding: 0;
    justify-content: center;
    border-color: var(--line);
    color: var(--paper);
    font-size: 1.2rem;
}

.btn--icon:hover {
    color: var(--lamp);
    border-color: var(--lamp);
}

.btn--small {
    height: 36px;
    padding: 0 14px;
    font-size: 0.875rem;
}

.chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.chip {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: var(--desk);
    color: var(--paper);
    font-size: 0.85rem;
    line-height: 1.5;
}

.chip--lamp {
    border-color: var(--lamp);
    color: var(--lamp);
    background: rgba(255, 200, 69, .08);
}

/* ---------- Nav ---------- */
.nav {
    position: sticky;
    top: 0;
    z-index: 50;
    transition: background-color .2s, border-color .2s;
    border-bottom: 1px solid transparent;
}

.nav--solid {
    background: rgba(15, 24, 48, .88);
    backdrop-filter: blur(10px);
    border-bottom-color: var(--line);
}

.nav__inner {
    display: flex;
    align-items: center;
    gap: 24px;
    height: 68px;
}

.nav__brand {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--paper);
    font-family: var(--font-display);
    font-weight: 600;
}

.nav__mark {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: var(--lamp);
    color: var(--ink);
    font-weight: 700;
    font-size: 0.9rem;
}

.nav__links {
    display: flex;
    gap: 4px;
    margin-left: auto;
}

.nav__links a {
    padding: 6px 12px;
    border-radius: 8px;
    color: var(--mute);
    font-size: 0.95rem;
}

.nav__links a:hover {
    color: var(--paper);
    background: var(--desk);
}

@media (max-width: 760px) {
    .nav__links { display: none; }
    .nav__inner > .btn { margin-left: auto; }
}

/* ---------- Hero ---------- */
.hero {
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 56px;
    align-items: end;
    padding-top: 96px;
    padding-bottom: 96px;
}

.hero__hello {
    color: var(--lamp);
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 1.1rem;
    margin-bottom: 12px;
}

.hero__name {
    font-size: clamp(3rem, 8vw, 5.75rem);
    line-height: 1.02;
    font-weight: 700;
    letter-spacing: -0.02em;
}

.hero__role {
    margin-top: 28px;
    max-width: 54ch;
    font-size: 1.125rem;
    color: #c9d1e6;
}

.hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 36px;
}

.hero__side {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.hero__photo {
    width: 220px;
    height: 220px;
    object-fit: cover;
    border-radius: 20px;
    border: 1px solid var(--line);
}

.now {
    margin: 0;
    border-top: 1px solid var(--line);
}

.now__row {
    padding: 14px 0;
    border-bottom: 1px solid var(--line);
}

.now dt {
    color: var(--mute);
    font-size: 0.85rem;
}

.now dd {
    margin: 2px 0 0;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 1.05rem;
}

.now dd span {
    display: block;
    font-family: var(--font-body);
    font-weight: 400;
    font-size: 0.875rem;
    color: var(--mute);
}

.now dd a {
    color: var(--lamp);
}

.reveal {
    animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;
    animation-delay: var(--d, 0ms);
}

@keyframes rise {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: none; }
}

@media (max-width: 860px) {
    .hero {
        grid-template-columns: 1fr;
        gap: 40px;
        padding-top: 56px;
        padding-bottom: 64px;
    }
    .hero__side { flex-direction: row; align-items: center; }
    .hero__photo { width: 120px; height: 120px; flex-shrink: 0; }
    .now { flex: 1; }
}

@media (max-width: 480px) {
    .hero__side { flex-direction: column; align-items: flex-start; }
    .now { width: 100%; }
}

/* ---------- Timeline ---------- */
.timeline {
    list-style: none;
    margin: 0;
    padding: 0;
}

.timeline__item {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 32px;
    padding: 28px 0;
    border-top: 1px solid var(--line);
}

.timeline__item:last-child {
    border-bottom: 1px solid var(--line);
}

.timeline__when {
    color: var(--mute);
    font-size: 0.95rem;
    padding-top: 4px;
}

.timeline__body h3 {
    font-size: 1.4rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 12px;
}

.timeline__body h3::before {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--c);
}

.timeline__role {
    color: var(--c);
    font-weight: 500;
    margin-top: 2px;
}

.timeline__body ul {
    margin: 12px 0 0;
    padding-left: 20px;
    color: #c9d1e6;
    max-width: 70ch;
}

.timeline__body li + li {
    margin-top: 6px;
}

@media (max-width: 640px) {
    .timeline__item { grid-template-columns: 1fr; gap: 8px; }
}

/* ---------- Projects ---------- */
.filters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 28px;
}

.filter {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 38px;
    padding: 0 14px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: transparent;
    color: var(--mute);
    font-family: var(--font-body);
    font-size: 0.925rem;
    cursor: pointer;
}

.filter:hover {
    color: var(--paper);
}

.filter--on {
    background: var(--paper);
    border-color: var(--paper);
    color: var(--ink);
}

.filter__count {
    font-size: 0.8rem;
    opacity: .7;
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
}

.card {
    display: flex;
    flex-direction: column;
    text-align: left;
    padding: 0;
    border-radius: 14px;
    border: 1px solid var(--line);
    background: var(--desk);
    color: var(--paper);
    overflow: hidden;
    cursor: pointer;
    font: inherit;
    transition: border-color .15s;
}

.card:hover {
    border-color: var(--c);
}

.card:hover .card__more {
    color: var(--paper);
}

/* Deskside: the one featured card */
.card--feature {
    grid-column: span 2;
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    border-color: rgba(255, 200, 69, .45);
    background:
        radial-gradient(90% 90% at 0% 0%, rgba(255, 200, 69, .16), transparent 60%),
        linear-gradient(160deg, var(--desk-2), #131d37);
    box-shadow: 0 24px 60px -30px rgba(255, 200, 69, .45);
}

.card--feature:hover {
    border-color: var(--lamp);
}

.feature__media {
    display: flex;
    align-items: center;
    padding: 22px 0 22px 22px;
}

.feature__media img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 12px;
    border: 2px solid var(--lamp);
    box-shadow: 0 0 0 6px rgba(255, 200, 69, .08), 0 18px 40px -16px rgba(0, 0, 0, .7);
}

.feature__body {
    display: flex;
    flex-direction: column;
    padding: 24px 24px 22px;
}

.feature__status {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 10px;
    margin-bottom: 14px;
}

.feature__meta {
    font-size: 0.8rem;
    color: var(--mute);
}

.feature__title {
    margin-top: 2px;
    font-size: 1.6rem;
    font-weight: 700;
    line-height: 1.25;
}

.feature__desc {
    margin: 8px 0 14px;
    color: #c9d1e6;
    font-size: 0.95rem;
}

.card--feature .chip {
    padding: 2px 10px;
    font-size: 0.78rem;
    background: rgba(15, 24, 48, .6);
}

.card--feature .card__more {
    margin-top: auto;
    padding: 18px 0 0;
}

@media (max-width: 680px) {
    .card--feature { grid-column: auto; grid-template-columns: 1fr; }
    .feature__media { padding: 16px 16px 0; }
}

.status {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 2px 10px;
    border-radius: 999px;
    background: rgba(62, 207, 142, .12);
    border: 1px solid rgba(62, 207, 142, .35);
    color: #3ecf8e;
    font-size: 0.8rem;
    font-weight: 600;
    line-height: 1.6;
}

.status__dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
    animation: pulse 1.8s ease-out infinite;
}

@keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(62, 207, 142, .6); }
    100% { box-shadow: 0 0 0 7px rgba(62, 207, 142, 0); }
}

.dialog__label {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
}

.card__media {
    aspect-ratio: 8 / 4;
    background: var(--desk-2);
    border-bottom: 3px solid var(--c);
}

.card__media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.card__body {
    flex: 1;
    padding: 18px 20px 0;
}

.card__company {
    font-size: 0.825rem;
    color: var(--c);
    font-weight: 500;
}

.card__title {
    margin-top: 2px;
    font-size: 1.15rem;
    font-weight: 600;
    line-height: 1.4;
}

.card__desc {
    margin-top: 8px;
    color: var(--mute);
    font-size: 0.925rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    white-space: pre-line;
}

.card__more {
    padding: 16px 20px 20px;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--lamp);
}

.card--skeleton {
    min-height: 360px;
    cursor: default;
}

.card--skeleton,
.line-skeleton {
    background: linear-gradient(90deg, var(--desk) 0%, var(--desk-2) 50%, var(--desk) 100%);
    background-size: 200% 100%;
    animation: shimmer 1.4s linear infinite;
}

.line-skeleton {
    list-style: none;
    height: 22px;
    border-radius: 6px;
}

@keyframes shimmer {
    to { background-position: -200% 0; }
}

.state {
    padding: 40px;
    border: 1px dashed var(--line);
    border-radius: 14px;
    text-align: center;
    color: var(--mute);
}

.state .btn {
    margin-top: 16px;
}

/* ---------- Skills ---------- */
.skills {
    margin: 0;
}

.skills__row {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 16px 32px;
    padding: 20px 0;
    border-top: 1px solid var(--line);
}

.skills__row:last-child {
    border-bottom: 1px solid var(--line);
}

.skills dt {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 1.05rem;
}

.skills dd {
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

@media (max-width: 640px) {
    .skills__row { grid-template-columns: 1fr; gap: 12px; }
}

/* ---------- Contact ---------- */
.contact {
    margin-top: 112px;
    padding: 88px 0;
    background: var(--lamp);
    color: var(--ink);
}

.contact__inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
    align-items: start;
}

.contact__title {
    color: var(--ink);
    font-size: clamp(2rem, 4.5vw, 3rem);
    font-weight: 700;
    line-height: 1.15;
}

.contact__text {
    margin-top: 16px;
    max-width: 40ch;
    font-size: 1.075rem;
}

.contact__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 14px;
}

.contact__list li {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 1.05rem;
}

.contact__list li > :first-child {
    font-size: 1.2rem;
}

.contact__list a {
    color: var(--ink);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
}

.contact__list a:hover {
    text-decoration-thickness: 2px;
}

.contact__list .line-skeleton {
    background: rgba(15, 24, 48, .12);
    animation: none;
}

.contact :focus-visible {
    outline-color: var(--ink);
}

.sep {
    margin: 0 8px;
    opacity: .5;
}

@media (max-width: 760px) {
    .contact__inner { grid-template-columns: 1fr; }
}

/* ---------- Footer ---------- */
.footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 24px;
    padding-top: 32px;
    padding-bottom: 96px;
    color: var(--mute);
    font-size: 0.875rem;
}

/* ---------- Dialog ---------- */
.dialog {
    position: fixed;
    inset: 0;
    z-index: 900;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(8, 12, 26, .72);
    backdrop-filter: blur(4px);
    animation: fade .2s ease both;
}

.dialog__panel {
    position: relative;
    width: 100%;
    max-width: 680px;
    max-height: calc(100vh - 48px);
    overflow-y: auto;
    padding: 36px;
    border-radius: 16px;
    background: var(--desk);
    border: 1px solid var(--line);
    border-top: 4px solid var(--c);
    color: var(--paper);
    animation: pop .25s cubic-bezier(.2, .7, .2, 1) both;
}

.dialog__close {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: transparent;
    color: var(--mute);
    cursor: pointer;
}

.dialog__close:hover {
    color: var(--paper);
}

.dialog__title {
    margin-top: 4px;
    padding-right: 40px;
    font-size: 1.6rem;
    font-weight: 700;
    line-height: 1.3;
}

.dialog__shot {
    display: block;
    width: 100%;
    height: auto;
    margin-top: 16px;
    border-radius: 12px;
    border: 1px solid var(--line);
}

.wf {
    list-style: none;
    margin: 0;
    padding: 0 0 0 14px;
    counter-reset: wf;
    border-left: 2px solid var(--line);
    margin-left: 13px;
}

.wf li {
    counter-increment: wf;
    position: relative;
    padding: 0 0 18px 24px;
}

.wf li:last-child {
    padding-bottom: 0;
}

.wf li::before {
    content: counter(wf);
    position: absolute;
    top: 0;
    left: -29px;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--lamp);
    color: var(--ink);
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 0.85rem;
}

.wf strong {
    display: block;
    font-family: var(--font-display);
    font-weight: 600;
}

.wf span {
    color: var(--mute);
    font-size: 0.925rem;
}

.wf__shot {
    margin: 24px 0 0;
}

.wf__shot img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 12px;
    border: 1px solid var(--line);
}

.wf__shot figcaption {
    margin-top: 8px;
    color: var(--mute);
    font-size: 0.85rem;
}

.dialog__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.dialog__desc {
    margin-top: 16px;
    white-space: pre-line;
    color: #c9d1e6;
}

.dialog__sub {
    margin-top: 28px;
    margin-bottom: 12px;
    font-size: 1.05rem;
    font-weight: 600;
}

.dialog__details {
    list-style: none;
    margin: 0 0 28px;
    padding: 0;
    display: grid;
    gap: 12px;
}

.dialog__details li {
    padding-left: 14px;
    border-left: 2px solid var(--c);
}

.dialog__details strong {
    display: block;
    font-weight: 600;
}

.dialog__details span {
    color: var(--mute);
    font-size: 0.925rem;
}

.dialog__empty {
    color: var(--mute);
    margin-bottom: 28px;
}

@media (max-width: 560px) {
    .dialog { padding: 12px; }
    .dialog__panel { padding: 28px 20px; }
}

@keyframes fade {
    from { opacity: 0; }
}

@keyframes pop {
    from { opacity: 0; transform: translateY(10px) scale(.98); }
}
</style>
