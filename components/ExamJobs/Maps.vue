<template>
    <div>
        <div class="route-bar">
            <div class="route-bar__points">
                <span class="route-bar__pin route-bar__pin--from"></span>
                <span>{{ origin.title }}</span>
                <span class="route-bar__arrow">ไป</span>
                <span class="route-bar__pin route-bar__pin--to"></span>
                <span>{{ destination.title }}</span>
            </div>
            <div class="route-bar__info">
                <template v-if="status === 'ready'">ระยะทาง {{ distance }}, ใช้เวลาประมาณ {{ interval }}</template>
                <template v-else-if="status === 'error'">คำนวณเส้นทางถนนไม่สำเร็จ แสดงเป็นเส้นตรงระหว่างสองจุดแทน</template>
                <template v-else>กำลังคำนวณเส้นทาง...</template>
            </div>
        </div>
        <longdo-map @load="loadMap" id="longdo-map" :zoom="13" :lastView="false" />
    </div>
</template>

<script setup lang="js">
import { ref } from 'vue';
import { LongdoMapLoad, LongdoMap } from 'longdo-map-vue'

LongdoMapLoad({
    apiKey: '3ac8f5a841d28b441991bd45c6288356',
})

const origin = { title: 'ต้นทาง: คลังสินค้า สีลม', location: { lat: 13.7295, lon: 100.5360 } }
const destination = { title: 'ปลายทาง: จุดส่งงาน อโศก', location: { lat: 13.7463, lon: 100.5618 } }

// Colored pins so origin and destination match the legend above the map
const pin = (color, label) => ({
    html: `<div style="display:flex;align-items:center;gap:4px;padding:3px 8px 3px 4px;border-radius:999px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.35);font:600 12px sans-serif;color:#1e293b;white-space:nowrap"><span style="width:14px;height:14px;border-radius:50%;background:${color};border:2px solid #fff;box-shadow:0 0 0 1px ${color}"></span>${label}</div>`,
    offset: { x: 9, y: 12 },
})
const markerOf = (point, color, label, detail) =>
    new longdo.Marker(point.location, { title: point.title, detail, icon: pin(color, label) })

const status = ref('loading')
const distance = ref('')
const interval = ref('')

function loadMap(map) {
    map.Layers.setBase(longdo.Layers.NORMAL)
    map.location({
        lat: (origin.location.lat + destination.location.lat) / 2,
        lon: (origin.location.lon + destination.location.lon) / 2,
    }, true)

    map.Event.bind('guideComplete', () => {
        distance.value = map.Route.distance(true)
        interval.value = map.Route.interval(true)
        status.value = 'ready'
    })
    map.Event.bind('guideError', () => drawStraightLine(map))

    map.Route.clear()
    map.Route.mode(longdo.RouteMode.Cost)
    map.Route.add(markerOf(origin, '#16a34a', 'ต้นทาง', 'จุดเริ่มต้นของงาน'))
    map.Route.add(markerOf(destination, '#dc2626', 'ปลายทาง', 'จุดที่ต้องไปถึง'))
    map.Route.search()
}

// Fallback when the routing service is unavailable: markers joined by a straight line
function drawStraightLine(map) {
    map.Route.clear()
    map.Overlays.add(markerOf(origin, '#16a34a', 'ต้นทาง'))
    map.Overlays.add(markerOf(destination, '#dc2626', 'ปลายทาง'))
    map.Overlays.add(new longdo.Polyline([origin.location, destination.location], {
        lineWidth: 4,
        lineColor: 'rgba(37, 99, 235, 0.9)',
    }))
    status.value = 'error'
}
</script>

<style scoped>
#longdo-map {
    width: 100%;
    height: 460px;
    border-radius: 10px;
    overflow: hidden;
}

.route-bar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 6px 16px;
    margin-bottom: 12px;
    padding: 10px 14px;
    border-radius: 10px;
    background: #f1f5f9;
    color: #1e293b;
    font-size: 0.9rem;
}

.route-bar__points {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    font-weight: 600;
}

.route-bar__pin {
    width: 10px;
    height: 10px;
    border-radius: 50%;
}

.route-bar__pin--from {
    background: #16a34a;
}

.route-bar__pin--to {
    background: #dc2626;
}

.route-bar__arrow {
    color: #64748b;
    font-weight: 400;
}

.route-bar__info {
    color: #475569;
}
</style>
