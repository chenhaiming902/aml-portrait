// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const leftPanel = document.getElementById('leftPanel');
    const toggleBtn = document.getElementById('toggleBtn');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    // 左侧面板收起/展开功能
    toggleBtn.addEventListener('click', function() {
        leftPanel.classList.toggle('collapsed');
        
        if (leftPanel.classList.contains('collapsed')) {
            toggleBtn.textContent = '展开';
        } else {
            toggleBtn.textContent = '收起';
        }
    });
    
    // 标签页切换功能
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 获取当前标签页ID
            const tabId = this.getAttribute('data-tab');
            
            // 移除所有标签按钮的active类
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // 隐藏所有标签内容
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // 为当前点击的标签按钮添加active类
            this.classList.add('active');
            
            // 显示对应标签内容
            document.getElementById(tabId).classList.add('active');
            
            // 滚动当前标签按钮到可见区域
            this.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
        });
    });
    
    // 初始化第一个标签页
    if (tabBtns.length > 0) {
        tabBtns[0].click();
    }
    
    // 防止iframe加载时出现空白
    const iframes = document.querySelectorAll('iframe');
    iframes.forEach(iframe => {
        iframe.addEventListener('load', function() {
            // 确保iframe高度正确
            this.style.height = this.contentWindow.document.body.scrollHeight + 'px';
        });
    });
    
    // 响应窗口大小变化
    window.addEventListener('resize', function() {
        // 调整iframe高度
        iframes.forEach(iframe => {
            if (iframe.contentWindow) {
                iframe.style.height = iframe.contentWindow.document.body.scrollHeight + 'px';
            }
        });
    });
});