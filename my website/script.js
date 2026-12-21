// (3) 使用document.getElementById获取轮播图容器的引用，保存在变量中
var slideshow = document.getElementById("slideshow");

// (4) 创建一个包含多张图片链接的数组
var images = [
    "image1.jpg",
    "image2.jpg",
    "image3.jpg",
    "image4.jpg"
];

// 当前图片索引
var currentIndex = 0;

// 定时器变量（用于暂停和恢复）
var timer = null;

// (6) 创建nextImage函数，用于切换到下一张图片
function nextImage() {
    // 索引递增，超过数组长度则回到第一张
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    // 将获取到的图片链接设置为轮播图容器的背景图
    slideshow.style.backgroundImage = "url('" + images[currentIndex] + "')";
}

// (7) 网页加载完成后，调用nextImage函数一次，显示初始的第一张图片
// 先设置第一张图片
slideshow.style.backgroundImage = "url('" + images[0] + "')";

// (5) 使用setInterval函数创建定时器，设置图片自动切换的时间间隔（每3000毫秒 = 3秒）
timer = setInterval(nextImage, 3000);

// (8) 为轮播图容器添加鼠标事件监听器
// 鼠标悬停时暂停播放
slideshow.addEventListener("mouseenter", function() {
    clearInterval(timer);
});

// 鼠标离开时重新开始播放
slideshow.addEventListener("mouseleave", function() {
    timer = setInterval(nextImage, 3000);
});