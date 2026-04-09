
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

function getAuthorProfile() {
    return authorProfile;
}
