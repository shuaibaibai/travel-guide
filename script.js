// 等待页面加载完成
window.addEventListener('DOMContentLoaded', function() {
    // 初始化地图
    var map = new AMap.Map('map', {
        zoom: 9,
        center: [119.81582, 30.62107], // 安吉中心点
        viewMode: '3D',
        resizeEnable: true
    });

    // 添加比例尺控件
    map.addControl(new AMap.Scale());
    
    // 添加缩放控件
    map.addControl(new AMap.ToolBar());

    // 地点信息数组
    var locations = [
        {
            name: '嘉兴海宁',
            position: [120.69478, 30.50963],
            type: '起点/终点',
            icon: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_r.png'
        },
        {
            name: '湖州安吉',
            position: [119.81582, 30.62107],
            type: '第一天目的地',
            icon: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_b.png'
        },
        {
            name: '中国竹乡国家森林公园',
            position: [119.74825, 30.66083],
            type: '景点',
            icon: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_g.png'
        },
        {
            name: '中南百草园',
            position: [119.76194, 30.62250],
            type: '景点',
            icon: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_g.png'
        },
        {
            name: '安吉竹博园',
            position: [119.79806, 30.61028],
            type: '景点',
            icon: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_g.png'
        },
        {
            name: '杭州良渚',
            position: [119.98750, 30.28056],
            type: '第二天目的地',
            icon: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_p.png'
        },
        {
            name: '良渚古城遗址公园',
            position: [119.96778, 30.26667],
            type: '景点',
            icon: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_g.png'
        }
    ];

    // 添加地点标记
    locations.forEach(function(location) {
        var marker = new AMap.Marker({
            position: location.position,
            title: location.name,
            icon: location.icon,
            offset: new AMap.Pixel(-13, -30)
        });
        
        marker.setMap(map);
        
        // 添加信息窗口
        var infoWindow = new AMap.InfoWindow({
            content: '<div style="padding: 10px;">' +
                     '<strong>' + location.name + '</strong><br/>' +
                     '类型: ' + location.type + '</div>',
            offset: new AMap.Pixel(0, -30)
        });
        
        // 点击标记显示信息窗口
        marker.on('click', function() {
            infoWindow.open(map, marker.getPosition());
        });
    });

    // 定义行程路线点
    var routePoints = [
        locations[0].position, // 嘉兴海宁
        locations[2].position, // 中国竹乡国家森林公园
        locations[3].position, // 中南百草园
        locations[1].position, // 湖州安吉（住宿）
        locations[4].position, // 安吉竹博园
        locations[6].position, // 良渚古城遗址公园
        locations[5].position, // 杭州良渚
        locations[0].position  // 返回嘉兴海宁
    ];

    // 创建驾车路线规划
    AMap.plugin(['AMap.Driving'], function() {
        // 为每天的行程创建不同的路线
        var day1Points = [locations[0].position, locations[1].position, locations[2].position, locations[1].position]; // 第一天：嘉兴 → 安吉 → 中国竹乡国家森林公园 → 安吉住宿
        var day2Points = [locations[1].position, locations[5].position, locations[6].position, locations[0].position]; // 第二天：安吉 → 良渚 → 良渚古城遗址公园 → 返回嘉兴
        
        // 第一天行程路线 - 使用绿色
        createDrivingRoute(day1Points, '#4CAF50', '第一天路线');
        
        // 第二天行程路线 - 使用蓝色
        createDrivingRoute(day2Points, '#2196F3', '第二天路线');
    });
    
    // 创建路线函数
    function createDrivingRoute(points, color, name) {
        var driving = new AMap.Driving({
            map: map,
            panel: null,
            autoFitView: false,
            hideMarkers: true,
            lineOptions: {
                strokeColor: color,
                strokeWeight: 6,
                strokeOpacity: 0.8,
                strokeStyle: 'solid',
                lineJoin: 'round',
                lineCap: 'round',
                zIndex: 50,
                showDir: true
            }
        });
        
        // 使用多段路径规划
        driving.search(points[0], points[points.length - 1], {
            waypoints: points.slice(1, -1)
        }, function(status, result) {
            if (status === 'complete') {
                console.log(name + '规划成功');
            } else {
                console.log(name + '规划失败', result);
                // 如果API规划失败，使用简单的折线
                fallbackRoute(points, color);
            }
        });
    }
    
    // 备用路线绘制函数
    function fallbackRoute(points, color) {
        var polyline = new AMap.Polyline({
            path: points,
            strokeColor: color,
            strokeWeight: 6,
            strokeOpacity: 0.8,
            strokeStyle: 'solid',
            lineJoin: 'round',
            lineCap: 'round',
            zIndex: 50,
            showDir: true
        });
        
        polyline.setMap(map);
        
        // 添加路线动画效果
        var strokeDasharray = [10, 5];
        polyline.setOptions({
            strokeDasharray: strokeDasharray
        });
        
        // 动态绘制路线效果
        var count = 0;
        setInterval(function() {
            count = (count + 1) % 10;
            polyline.setOptions({
                strokeDasharray: [10 - count, 5 + count]
            });
        }, 100);
    }

    // 自动调整地图视野以显示所有标记点
    map.setFitView();

    // 添加图例
    var legend = document.createElement('div');
    legend.className = 'map-legend';
    legend.style.position = 'absolute';
    legend.style.bottom = '30px';
    legend.style.right = '30px';
    legend.style.backgroundColor = 'white';
    legend.style.padding = '15px';
    legend.style.borderRadius = '5px';
    legend.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    legend.style.zIndex = '100';
    legend.style.fontSize = '14px';
    
    legend.innerHTML = '<strong>图例</strong><br/>' +
                       '<img src="https://webapi.amap.com/theme/v1.3/markers/n/mark_r.png" width="20" height="25" /> 起点/终点<br/>' +
                       '<img src="https://webapi.amap.com/theme/v1.3/markers/n/mark_b.png" width="20" height="25" /> 第一天目的地<br/>' +
                       '<img src="https://webapi.amap.com/theme/v1.3/markers/n/mark_p.png" width="20" height="25" /> 第二天目的地<br/>' +
                       '<img src="https://webapi.amap.com/theme/v1.3/markers/n/mark_g.png" width="20" height="25" /> 景点<br/>' +
                       '<div style="background-color: #4CAF50; height: 6px; width: 30px; display: inline-block; margin-right: 5px;"></div> 第一天行程路线<br/>' +
                       '<div style="background-color: #2196F3; height: 6px; width: 30px; display: inline-block; margin-right: 5px;"></div> 第二天行程路线';
    
    document.getElementById('map').appendChild(legend);

    // 优化地图初始视图
    setTimeout(function() {
        map.setFitView();
    }, 500);
});