/* ============================================
   AI个性化旅游路线生成系统 - 主交互脚本
   ============================================ */

(function () {
  'use strict';

  // ==================== 城市数据 ====================
  const CITY_DATA = {
    hangzhou: {
      name: '杭州',
      center: [30.2741, 120.1551],
      zoom: 13,
      pois: [
        { name: '西湖', lat: 30.2590, lng: 120.1388, type: 'scenic', duration: 180, desc: '世界文化遗产，杭州标志性景点', rating: 4.8 },
        { name: '灵隐寺', lat: 30.2408, lng: 120.1000, type: 'scenic', duration: 120, desc: '千年古刹，江南著名禅宗寺院', rating: 4.7 },
        { name: '河坊街', lat: 30.2470, lng: 120.1680, type: 'food', duration: 90, desc: '历史文化街区，汇聚杭州特色美食', rating: 4.5 },
        { name: '西溪湿地', lat: 30.2650, lng: 120.0620, type: 'nature', duration: 150, desc: '国家湿地公园，城市中的自然绿洲', rating: 4.6 },
        { name: '龙井村', lat: 30.2280, lng: 120.1250, type: 'culture', duration: 90, desc: '龙井茶产地，品茶赏景两不误', rating: 4.4 },
        { name: '南宋御街', lat: 30.2490, lng: 120.1700, type: 'culture', duration: 60, desc: '南宋皇城遗址上的步行街', rating: 4.3 },
        { name: '断桥残雪', lat: 30.2600, lng: 120.1510, type: 'scenic', duration: 45, desc: '西湖十景之一，白蛇传传说发生地', rating: 4.5 },
        { name: '知味观', lat: 30.2460, lng: 120.1690, type: 'food', duration: 60, desc: '百年老字号，杭帮菜代表', rating: 4.4 },
        { name: '雷峰塔', lat: 30.2480, lng: 120.1490, type: 'scenic', duration: 60, desc: '西湖标志性建筑，登塔俯瞰全景', rating: 4.5 },
        { name: '九溪烟树', lat: 30.2150, lng: 120.1150, type: 'nature', duration: 120, desc: '九溪十八涧，徒步好去处', rating: 4.6 }
      ]
    },
    chengdu: {
      name: '成都',
      center: [30.5728, 104.0668],
      zoom: 13,
      pois: [
        { name: '大熊猫繁育基地', lat: 30.7328, lng: 104.1458, type: 'scenic', duration: 180, desc: '近距离观赏国宝大熊猫', rating: 4.8 },
        { name: '宽窄巷子', lat: 30.6697, lng: 104.0553, type: 'culture', duration: 120, desc: '成都历史文化名片', rating: 4.5 },
        { name: '锦里古街', lat: 30.6460, lng: 104.0480, type: 'food', duration: 90, desc: '三国文化+成都小吃', rating: 4.4 },
        { name: '武侯祠', lat: 30.6435, lng: 104.0480, type: 'culture', duration: 90, desc: '三国圣地，诸葛亮纪念地', rating: 4.6 },
        { name: '春熙路', lat: 30.6571, lng: 104.0817, type: 'shopping', duration: 120, desc: '成都最繁华的商业步行街', rating: 4.3 },
        { name: '人民公园', lat: 30.6560, lng: 104.0630, type: 'nature', duration: 60, desc: '体验成都慢生活的最佳去处', rating: 4.4 },
        { name: '太古里', lat: 30.6520, lng: 104.0840, type: 'shopping', duration: 90, desc: '时尚购物+美食聚集地', rating: 4.5 },
        { name: '玉林路', lat: 30.6400, lng: 104.0600, type: 'food', duration: 90, desc: '成都地道美食街，赵雷歌中的玉林', rating: 4.3 },
        { name: '青城山', lat: 30.8980, lng: 103.5720, type: 'nature', duration: 240, desc: '道教名山，天下幽', rating: 4.7 },
        { name: '都江堰', lat: 30.9984, lng: 103.6070, type: 'scenic', duration: 180, desc: '世界水利文化鼻祖', rating: 4.7 }
      ]
    },
    beijing: {
      name: '北京',
      center: [39.9042, 116.4074],
      zoom: 12,
      pois: [
        { name: '故宫博物院', lat: 39.9163, lng: 116.3972, type: 'scenic', duration: 240, desc: '世界最大宫殿建筑群', rating: 4.9 },
        { name: '天安门广场', lat: 39.9055, lng: 116.3976, type: 'scenic', duration: 60, desc: '世界最大的城市中心广场', rating: 4.7 },
        { name: '颐和园', lat: 39.9998, lng: 116.2755, type: 'scenic', duration: 180, desc: '皇家园林博物馆', rating: 4.8 },
        { name: '南锣鼓巷', lat: 39.9370, lng: 116.4030, type: 'culture', duration: 90, desc: '北京最古老的街区之一', rating: 4.4 },
        { name: '王府井', lat: 39.9137, lng: 116.4103, type: 'shopping', duration: 120, desc: '中华第一街', rating: 4.3 },
        { name: '798艺术区', lat: 39.9838, lng: 116.4940, type: 'culture', duration: 120, desc: '当代艺术聚集地', rating: 4.5 },
        { name: '簋街', lat: 39.9400, lng: 116.4250, type: 'food', duration: 90, desc: '北京著名美食街', rating: 4.3 },
        { name: '天坛公园', lat: 39.8822, lng: 116.4066, type: 'scenic', duration: 120, desc: '明清祭天圣地', rating: 4.7 },
        { name: '什刹海', lat: 39.9400, lng: 116.3830, type: 'nature', duration: 90, desc: '老北京风貌保存最完好的地方', rating: 4.5 },
        { name: '国家博物馆', lat: 39.9050, lng: 116.3970, type: 'culture', duration: 150, desc: '中华文物收藏最丰富的博物馆', rating: 4.6 }
      ]
    },
    shanghai: {
      name: '上海',
      center: [31.2304, 121.4737],
      zoom: 13,
      pois: [
        { name: '外滩', lat: 31.2400, lng: 121.4900, type: 'scenic', duration: 90, desc: '万国建筑博览群', rating: 4.8 },
        { name: '豫园', lat: 31.2272, lng: 121.4920, type: 'culture', duration: 90, desc: '江南古典园林', rating: 4.5 },
        { name: '南京路步行街', lat: 31.2350, lng: 121.4750, type: 'shopping', duration: 120, desc: '中华商业第一街', rating: 4.4 },
        { name: '田子坊', lat: 31.2100, lng: 121.4680, type: 'culture', duration: 90, desc: '石库门里的创意市集', rating: 4.4 },
        { name: '城隍庙', lat: 31.2260, lng: 121.4920, type: 'food', duration: 60, desc: '上海小吃聚集地', rating: 4.3 },
        { name: '陆家嘴', lat: 31.2390, lng: 121.5000, type: 'scenic', duration: 90, desc: '东方明珠、上海中心所在地', rating: 4.6 },
        { name: '新天地', lat: 31.2200, lng: 121.4740, type: 'food', duration: 90, desc: '石库门里的时尚地标', rating: 4.5 },
        { name: '迪士尼乐园', lat: 31.1440, lng: 121.6570, type: 'scenic', duration: 360, desc: '中国大陆首座迪士尼主题乐园', rating: 4.7 },
        { name: '武康路', lat: 31.2060, lng: 121.4400, type: 'culture', duration: 60, desc: '梧桐树下的历史名街', rating: 4.5 },
        { name: '静安寺', lat: 31.2230, lng: 121.4480, type: 'scenic', duration: 45, desc: '千年古刹，闹中取静', rating: 4.4 }
      ]
    }
  };

  // ==================== 全局状态 ====================
  let map = null;
  let routeLayers = [];
  let markerLayers = [];
  let currentRoute = [];
  let isPlaying = false;
  let playbackTimer = null;
  let routeMarker = null;
  let selectedDays = 2;
  let selectedTags = ['scenic', 'food'];

  // ==================== 初始化 ====================
  document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initHeroCanvas();
    initMap();
    initFormInteractions();
    initToolbar();
    initScrollAnimations();
    initStatCounters();
  });

  // ==================== 导航栏 ====================
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    var toggle = document.getElementById('navToggle');
    var links = document.querySelector('.nav-links');

    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });

    // 点击链接关闭菜单
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
      });
    });
  }

  // ==================== Hero Canvas 粒子背景 ====================
  function initHeroCanvas() {
    var canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var particles = [];
    var connections = [];

    function resize() {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }
    resize();
    window.addEventListener('resize', resize);

    // 创建粒子
    for (var i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 1,
        opacity: Math.random() * 0.3 + 0.1
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      var w = canvas.offsetWidth;
      var h = canvas.offsetHeight;

      // 绘制连线
      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = 'rgba(13,148,136,' + (0.06 * (1 - dist / 150)) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // 绘制粒子
      for (var k = 0; k < particles.length; k++) {
        var p = particles[k];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(13,148,136,' + p.opacity + ')';
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }

      requestAnimationFrame(draw);
    }
    draw();
  }

  // ==================== Leaflet 地图 ====================
  function initMap() {
    map = L.map('map', {
      center: [30.2741, 120.1551],
      zoom: 13,
      zoomControl: false
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18
    }).addTo(map);
  }

  // ==================== 表单交互 ====================
  function initFormInteractions() {
    // 天数选择
    document.querySelectorAll('.day-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.day-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        selectedDays = parseInt(btn.dataset.days);
      });
    });

    // 标签选择
    document.querySelectorAll('.tag-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        btn.classList.toggle('active');
        selectedTags = [];
        document.querySelectorAll('.tag-btn.active').forEach(function (b) {
          selectedTags.push(b.dataset.tag);
        });
      });
    });

    // 生成按钮
    document.getElementById('generateBtn').addEventListener('click', generateRoute);
  }

  // ==================== 工具栏 ====================
  function initToolbar() {
    document.querySelectorAll('.tool-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tool = btn.dataset.tool;
        document.querySelectorAll('.tool-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        // 切换面板
        document.getElementById('layerPanel').style.display = tool === 'layers' ? 'block' : 'none';
        document.getElementById('playbackControls').style.display = tool === 'playback' ? 'flex' : 'none';
      });
    });

    // 图层切换
    document.querySelectorAll('.layer-toggle input').forEach(function (cb) {
      cb.addEventListener('change', function () {
        // 简单的图层切换演示
        var layer = cb.dataset.layer;
        if (cb.checked) {
          showToast('已开启' + getLayerName(layer));
        } else {
          showToast('已关闭' + getLayerName(layer));
        }
      });
    });

    // 播放按钮
    document.getElementById('playBtn').addEventListener('click', togglePlayback);
    document.getElementById('timelineSlider').addEventListener('input', function () {
      updatePlaybackPosition(parseInt(this.value));
    });
  }

  function getLayerName(key) {
    var names = { scenic: '景点层', food: '餐饮层', hotel: '住宿层', traffic: '交通层', heatmap: '热力图', weather: '天气层' };
    return names[key] || key;
  }

  // ==================== 路线生成 ====================
  function generateRoute() {
    var btn = document.getElementById('generateBtn');
    var btnText = btn.querySelector('.btn-text');
    var btnLoading = btn.querySelector('.btn-loading');

    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    btn.disabled = true;

    // 清除旧路线
    clearRoute();

    var dest = document.getElementById('demoDest').value;
    var city = CITY_DATA[dest];

    // 模拟AI生成延迟
    setTimeout(function () {
      // 筛选匹配标签的POI
      var filteredPois = city.pois.filter(function (poi) {
        return selectedTags.indexOf(poi.type) !== -1;
      });

      // 如果没有匹配的，取全部
      if (filteredPois.length === 0) filteredPois = city.pois.slice();

      // 按天数分组
      var poisPerDay = Math.ceil(filteredPois.length / selectedDays);
      currentRoute = [];

      for (var d = 0; d < selectedDays; d++) {
        var dayPois = filteredPois.slice(d * poisPerDay, (d + 1) * poisPerDay);
        if (dayPois.length === 0 && d === selectedDays - 1) {
          dayPois = filteredPois.slice(-1);
        }
        currentRoute.push({
          day: d + 1,
          pois: dayPois
        });
      }

      // 移动地图
      map.flyTo(city.center, city.zoom, { duration: 1.5 });

      // 绘制路线
      setTimeout(function () {
        drawRoute(city);
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        btn.disabled = false;
        showToast('已生成 ' + city.name + ' ' + selectedDays + '天路线，共 ' + filteredPois.length + '个景点');
      }, 800);

    }, 1500);
  }

  function drawRoute(city) {
    var colors = ['#0d9488', '#f59e0b', '#8b5cf6', '#ef4444'];

    currentRoute.forEach(function (day, dayIndex) {
      var color = colors[dayIndex % colors.length];
      var dayGroup = L.layerGroup().addTo(map);

      // 绘制路线连线
      if (day.pois.length > 1) {
        var latlngs = day.pois.map(function (poi) { return [poi.lat, poi.lng]; });
        var polyline = L.polyline(latlngs, {
          color: color,
          weight: 4,
          opacity: 0.8,
          dashArray: '8, 6',
          lineCap: 'round'
        }).addTo(dayGroup);
        routeLayers.push(polyline);
      }

      // 绘制标记
      day.pois.forEach(function (poi, poiIndex) {
        var markerHtml = '<div class="custom-marker marker-' + poi.type + '">' + (poiIndex + 1) + '</div>';
        var icon = L.divIcon({
          html: markerHtml,
          className: '',
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });

        var marker = L.marker([poi.lat, poi.lng], { icon: icon }).addTo(dayGroup);
        marker.bindPopup(
          '<div style="min-width:200px;font-family:var(--font)">' +
          '<strong style="font-size:1rem">' + poi.name + '</strong>' +
          '<div style="color:#f59e0b;font-size:0.85rem;margin:4px 0">' + '★'.repeat(Math.floor(poi.rating)) + ' ' + poi.rating + '</div>' +
          '<p style="color:#78716c;font-size:0.85rem;margin:4px 0">' + poi.desc + '</p>' +
          '<div style="font-size:0.8rem;color:#0d9488;font-weight:600">建议停留 ' + Math.floor(poi.duration / 60) + '小时' + (poi.duration % 60) + '分钟</div>' +
          '<div style="font-size:0.75rem;color:#78716c;margin-top:4px">Day ' + day.day + ' · 第' + (poiIndex + 1) + '站</div>' +
          '</div>',
          { className: 'custom-popup' }
        );
        markerLayers.push(marker);
      });

      routeLayers.push(dayGroup);
    });

    // 更新时间轴
    var slider = document.getElementById('timelineSlider');
    slider.max = (currentRoute.length * 100) - 1;
    slider.value = 0;
    document.getElementById('timelineLabel').textContent = 'Day 1 - 08:00';
  }

  function clearRoute() {
    routeLayers.forEach(function (layer) {
      map.removeLayer(layer);
    });
    markerLayers.forEach(function (m) {
      map.removeLayer(m);
    });
    routeLayers = [];
    markerLayers = [];
    currentRoute = [];
    if (routeMarker) {
      map.removeLayer(routeMarker);
      routeMarker = null;
    }
    stopPlayback();
  }

  // ==================== 时空回放 ====================
  function togglePlayback() {
    if (currentRoute.length === 0) {
      showToast('请先生成路线');
      return;
    }
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  }

  function startPlayback() {
    isPlaying = true;
    var playBtn = document.getElementById('playBtn');
    playBtn.innerHTML = '<svg viewBox="0 0 20 20" fill="currentColor"><rect x="4" y="3" width="4" height="14" rx="1"/><rect x="12" y="3" width="4" height="14" rx="1"/></svg>';

    var slider = document.getElementById('timelineSlider');
    var val = parseInt(slider.value);

    playbackTimer = setInterval(function () {
      val += 1;
      if (val >= parseInt(slider.max)) {
        val = 0;
      }
      slider.value = val;
      updatePlaybackPosition(val);
    }, 80);
  }

  function stopPlayback() {
    isPlaying = false;
    if (playbackTimer) {
      clearInterval(playbackTimer);
      playbackTimer = null;
    }
    var playBtn = document.getElementById('playBtn');
    playBtn.innerHTML = '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M4 4l12 6-12 6V4z"/></svg>';
  }

  function updatePlaybackPosition(val) {
    if (currentRoute.length === 0) return;

    var totalSteps = currentRoute.length * 100;
    var dayIndex = Math.floor(val / 100);
    var stepInDay = val % 100;

    if (dayIndex >= currentRoute.length) dayIndex = currentRoute.length - 1;
    var day = currentRoute[dayIndex];
    var pois = day.pois;

    if (pois.length === 0) return;

    // 计算当前位置（在POI之间插值）
    var segmentLength = 100 / (pois.length);
    var poiFloatIndex = stepInDay / segmentLength;
    var poiA = Math.min(Math.floor(poiFloatIndex), pois.length - 1);
    var poiB = Math.min(poiA + 1, pois.length - 1);
    var t = poiFloatIndex - poiA;

    var lat = pois[poiA].lat + (pois[poiB].lat - pois[poiA].lat) * t;
    var lng = pois[poiA].lng + (pois[poiB].lng - pois[poiA].lng) * t;

    // 更新或创建移动标记
    if (routeMarker) {
      routeMarker.setLatLng([lat, lng]);
    } else {
      var markerHtml = '<div class="route-marker"></div>';
      var icon = L.divIcon({
        html: markerHtml,
        className: '',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });
      routeMarker = L.marker([lat, lng], { icon: icon }).addTo(map);
    }

    // 更新标签
    var hour = Math.floor(8 + stepInDay * 0.14);
    var min = Math.floor((stepInDay * 0.14 % 1) * 60);
    if (hour > 21) hour = 21;
    if (min > 59) min = 59;
    document.getElementById('timelineLabel').textContent =
      'Day ' + (dayIndex + 1) + ' - ' + String(hour).padStart(2, '0') + ':' + String(min).padStart(2, '0');
  }

  // ==================== 滚动动画 ====================
  function initScrollAnimations() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // 功能卡片
    document.querySelectorAll('.feature-card').forEach(function (card, i) {
      card.style.transitionDelay = (i % 3) * 100 + 'ms';
      observer.observe(card);
    });

    // 时间线
    document.querySelectorAll('.timeline-item').forEach(function (item) {
      observer.observe(item);
    });
  }

  // ==================== 数字计数动画 ====================
  function initStatCounters() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach(function (el) {
      observer.observe(el);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.dataset.target);
    var duration = 1500;
    var start = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  // ==================== Toast 提示 ====================
  function showToast(message) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = 'position:fixed;bottom:2rem;left:50%;transform:translateX(-50%) translateY(20px);' +
      'background:#1c1917;color:#fff;padding:0.75rem 1.5rem;border-radius:100px;font-size:0.9rem;font-weight:500;' +
      'z-index:9999;opacity:0;transition:all 0.3s ease;box-shadow:0 4px 16px rgba(0,0,0,0.15);font-family:var(--font);';
    document.body.appendChild(toast);

    requestAnimationFrame(function () {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(function () { toast.remove(); }, 300);
    }, 3000);
  }

})();
