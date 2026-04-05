const defaultTags = [
    { id: 'landscape', name: '风景', color: 'bg-sky-blue' },
    { id: 'animal', name: '动物', color: 'bg-coral-orange' },
    { id: 'portrait', name: '人物', color: 'bg-candy-pink' },
    { id: 'fantasy', name: '幻想', color: 'bg-grape-purple' },
    { id: 'nature', name: '自然', color: 'bg-sky-blue' },
    { id: 'abstract', name: '抽象', color: 'bg-ocean-blue' },
    { id: 'still-life', name: '静物', color: 'bg-sunny-yellow' },
    { id: 'story', name: '故事', color: 'bg-candy-pink' },
];

const defaultArtworks = [
    {
        id: 1,
        title: '彩虹下的城堡',
        description: '这是我梦想中的城堡，有七彩的彩虹和美丽的花朵。城堡里住着善良的公主和可爱的小动物们。',
        image: 'https://picsum.photos/seed/castle/400/300',
        tags: ['fantasy', 'landscape'],
        date: '2024-01-15'
    },
    {
        id: 2,
        title: '快乐的小兔子',
        description: '春天来了，小兔子在花园里蹦蹦跳跳，采着美丽的花朵。',
        image: 'https://picsum.photos/seed/rabbit/400/350',
        tags: ['animal', 'nature'],
        date: '2024-01-20'
    },
    {
        id: 3,
        title: '海底世界',
        description: '我画的海底世界，有五颜六色的鱼儿、美丽的珊瑚和可爱的小海龟。',
        image: 'https://picsum.photos/seed/ocean/400/320',
        tags: ['animal', 'nature', 'fantasy'],
        date: '2024-02-01'
    },
    {
        id: 4,
        title: '我的家人',
        description: '这是我的全家福，爸爸、妈妈和我，还有我们的小狗。我们在一起很开心！',
        image: 'https://picsum.photos/seed/family/400/380',
        tags: ['portrait'],
        date: '2024-02-10'
    },
    {
        id: 5,
        title: '星空下的梦想',
        description: '夜晚的星空很美，我想飞到星星上去看看。画中有我坐着火箭去探险。',
        image: 'https://picsum.photos/seed/stars/400/300',
        tags: ['fantasy', 'landscape'],
        date: '2024-02-15'
    },
    {
        id: 6,
        title: '春天的花园',
        description: '春天来了，花园里开满了各种颜色的花，蝴蝶在花丛中飞舞。',
        image: 'https://picsum.photos/seed/garden/400/360',
        tags: ['nature', 'landscape'],
        date: '2024-02-20'
    },
    {
        id: 7,
        title: '我的宠物猫',
        description: '这是我养的小猫咪，它叫咪咪，喜欢玩毛线球和晒太阳。',
        image: 'https://picsum.photos/seed/cat/400/340',
        tags: ['animal', 'portrait'],
        date: '2024-03-01'
    },
    {
        id: 8,
        title: '神奇的森林',
        description: '森林里有神奇的树，树上结着彩虹色的果实，小动物们都很喜欢。',
        image: 'https://picsum.photos/seed/forest/400/310',
        tags: ['fantasy', 'nature'],
        date: '2024-03-05'
    },
    {
        id: 9,
        title: '生日派对',
        description: '今天是我的生日，爸爸妈妈给我准备了漂亮的蛋糕和礼物，我好开心！',
        image: 'https://picsum.photos/seed/birthday/400/350',
        tags: ['story', 'portrait'],
        date: '2024-03-10'
    },
    {
        id: 10,
        title: '太空探险',
        description: '我想当一名宇航员，去探索神秘的太空，看看外星球是什么样子的。',
        image: 'https://picsum.photos/seed/space/400/320',
        tags: ['fantasy', 'story'],
        date: '2024-03-15'
    },
    {
        id: 11,
        title: '水果篮子',
        description: '妈妈买了好多水果，有苹果、香蕉、橙子，我画了下来。',
        image: 'https://picsum.photos/seed/fruits/400/300',
        tags: ['still-life'],
        date: '2024-03-20'
    },
    {
        id: 12,
        title: '彩色气球',
        description: '公园里有很多彩色气球，我选了一个红色的，它带着我的梦想飞向天空。',
        image: 'https://picsum.photos/seed/balloons/400/380',
        tags: ['abstract', 'story'],
        date: '2024-03-25'
    }
];

const defaultBooks = [
    {
        id: 1,
        title: '小兔子的冒险',
        cover: 'https://picsum.photos/seed/bookcover1/300/400',
        description: '一只勇敢的小兔子踏上寻找彩虹尽头的旅程，途中遇到了很多有趣的朋友。',
        tags: ['animal', 'fantasy', 'story'],
        pages: [
            { image: 'https://picsum.photos/seed/bpage1/800/600', text: '从前，有一只可爱的小兔子，它住在一个美丽的森林里。' },
            { image: 'https://picsum.photos/seed/bpage2/800/600', text: '有一天，小兔子看到了一道美丽的彩虹，它想去看看彩虹的尽头有什么。' },
            { image: 'https://picsum.photos/seed/bpage3/800/600', text: '于是，小兔子背起小背包，开始了它的冒险旅程。' },
            { image: 'https://picsum.photos/seed/bpage4/800/600', text: '路上，它遇到了一只友好的小鸟，小鸟告诉它彩虹的方向。' },
            { image: 'https://picsum.photos/seed/bpage5/800/600', text: '小兔子继续前进，终于找到了彩虹的尽头，那里有一片美丽的花海！' }
        ]
    },
    {
        id: 2,
        title: '魔法画笔',
        cover: 'https://picsum.photos/seed/bookcover2/300/400',
        description: '一个小女孩得到了一支神奇的画笔，画出来的东西都会变成真的！',
        tags: ['fantasy', 'story'],
        pages: [
            { image: 'https://picsum.photos/seed/mpage1/800/600', text: '小女孩艾米最喜欢画画了，她每天都会画很多画。' },
            { image: 'https://picsum.photos/seed/mpage2/800/600', text: '有一天，她在阁楼里发现了一支闪闪发光的画笔。' },
            { image: 'https://picsum.photos/seed/mpage3/800/600', text: '当她画了一只小鸟，小鸟竟然飞了起来！这是一支魔法画笔！' },
            { image: 'https://picsum.photos/seed/mpage4/800/600', text: '艾米用画笔帮助了很多人，她画食物给饥饿的人，画房子给无家可归的人。' },
            { image: 'https://picsum.photos/seed/mpage5/800/600', text: '从此，艾米用她的魔法画笔，让世界变得更美好。' }
        ]
    },
    {
        id: 3,
        title: '星星的愿望',
        cover: 'https://picsum.photos/seed/bookcover3/300/400',
        description: '一颗小星星从天上掉下来，遇到了一个小男孩，他们成为了最好的朋友。',
        tags: ['fantasy', 'story', 'nature'],
        pages: [
            { image: 'https://picsum.photos/seed/spage1/800/600', text: '夜空中，有一颗小星星特别想看看地上的世界。' },
            { image: 'https://picsum.photos/seed/spage2/800/600', text: '有一天晚上，小星星不小心从天上掉了下来。' },
            { image: 'https://picsum.photos/seed/spage3/800/600', text: '它掉在了一个小男孩的花园里，小男孩发现了它。' },
            { image: 'https://picsum.photos/seed/spage4/800/600', text: '小男孩和小星星成为了好朋友，他们一起玩耍，一起看月亮。' },
            { image: 'https://picsum.photos/seed/spage5/800/600', text: '最后，小星星要回到天上去了，但它答应会每晚都为小男孩闪烁。' }
        ]
    }
];

const authorProfile = {
    name: '小画家',
    title: '热爱绘画的小朋友',
    avatar: null,
    bio: `<p>大家好！我是一个热爱画画的小朋友，今年8岁了。</p>
          <p class="mt-3">我喜欢用画笔记录生活中的美好瞬间，用色彩表达我的想象和梦想。每一幅画都是我心中的一个小故事。</p>
          <p class="mt-3">我最喜欢画动物和风景，还有我想象中的神奇世界。希望你们喜欢我的作品！</p>`,
    achievements: [
        { icon: '🥇', title: '校园绘画比赛', subtitle: '一等奖' },
        { icon: '🎨', title: '创意美术展', subtitle: '优秀作品奖' },
        { icon: '⭐', title: '小小艺术家', subtitle: '荣誉称号' }
    ],
    contact: {
        email: 'hello@example.com'
    },
    social: [
        { name: 'Instagram', icon: '📷', url: '#' },
        { name: 'Twitter', icon: '🐦', url: '#' },
        { name: 'YouTube', icon: '📺', url: '#' }
    ]
};

function getTags() {
    return defaultTags;
}

function getArtworks() {
    const stored = localStorage.getItem('kidsGalleryArtworks');
    if (stored) {
        return JSON.parse(stored);
    }
    return defaultArtworks;
}

function getBooks() {
    const stored = localStorage.getItem('kidsGalleryBooks');
    if (stored) {
        return JSON.parse(stored);
    }
    return defaultBooks;
}

function getAuthorProfile() {
    return authorProfile;
}
