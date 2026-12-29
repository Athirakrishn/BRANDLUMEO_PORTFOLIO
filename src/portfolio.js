export const categories = [
  { id: 'posters', label: 'Poster Designs', description: 'Social media creatives, promotional campaigns and advertisements.', type: 'image' },
  { id: 'branding', label: 'Branding & Logo Designs', description: 'Logo design and existing brand identity assets.', type: 'image' },
  { id: 'motion', label: 'Motion Graphics & AI Reels', description: 'Creative visual storytelling through animation and motion-led content.', type: 'video' },
  { id: 'reels', label: 'Reels & Anchor Videos', description: 'Social-first videos, presenter-led content and promotional reels.', type: 'video' },
]

const image = (category, file, title, description) => ({
  id: category + '-' + file, category, type: 'image', src: '/work/' + category + '/' + file, title, description,
})

export const video = (category, file, title, description, poster) => ({
  id: category + '-' + file, category, type: 'video', src: '/work/videos/' + file, title, description, poster,
})

export const projects = [
  image('posters', 'brandlumeo-cinematic-stories.jpeg', 'Cinematic stories', 'Video production promotion'),
  image('posters', 'brandlumeo-presentation-videos.jpeg', 'Presentation videos', 'BrandLumeo video presentation offer'),
  image('posters', 'brandlumeo-a-to-z.jpeg', 'A to Z package', 'BrandLumeo marketing campaign'),
  image('posters', 'brandlumeo-brand-refresh.jpeg', 'Your brand needs a refresh', 'Brand identity marketing creative'),
  image('posters', 'edufix-graphic-design-launch.jpeg', 'Edufix - Graphic design launch', 'Course launch promotional poster'),
  image('posters', 'edufix-graphic-design.jpeg', 'Edufix - Graphic design', 'Graphic design course promotion'),
  image('posters', 'edufix-career-courses.jpeg', 'Edufix - Career courses', 'Learning programme promotion'),
  image('posters', 'edufix-mobile-editing-webinar.jpeg', 'Edufix - Mobile editing webinar', 'Free webinar announcement'),
  image('posters', 'edufix-ai-video-editing.jpeg', 'Edufix - AI video editing', 'Mobile video editing course campaign'),
  image('posters', 'eyetrack-christmas.jpeg', 'Eyetrack - Merry Christmas', 'Christmas greeting creative'),
  image('posters', 'fashion-fabric-promotion.jpeg', 'Fashion Fabric', 'Fashion retail promotional creative'),
  image('posters', 'fashion-fabric-christmas.jpeg', 'Fashion Fabric - Christmas', 'Festive fashion campaign'),
  image('posters', 'salon-bridal-look.jpeg', 'Your dream bridal look', 'Bridal makeup promotional creative'),
  image('posters', 'salon-skin-glow.jpeg', 'The ultimate skin glow', 'Salon skincare promotional poster'),

  image('posters', '12.jpeg', 'Make your brand stand out', 'Social media marketing campaign'),
  image('posters', '6.jpeg', 'Edufix Learning', 'Career-focused promotional design'),
  image('posters', '7.jpeg', 'Roots Family Salon', 'Grand opening announcement'),
  image('posters', '3.jpeg', 'BrandLumeo — Social campaign', 'Creative digital marketing poster'),
  image('posters', '8.jpeg', 'MYF Education', 'Education admission campaign'),
  image('posters', '13.jpeg', 'BrandLumeo — Storytelling', 'Creative brand communication'),
  image('posters', '2.jpeg', 'Mobile communication', 'Promotional social media creative'),
  image('posters', '4.jpeg', 'Social media presence', 'Brand awareness campaign'),
  image('posters', '5.jpeg', 'SA Vision', 'Business advertising creative'),
  image('posters', '0.jpeg', 'Social media impact', 'Creative marketing campaign'),
  image('posters', '10.jpeg', 'Marketing made simple', 'BrandLumeo promotional creative'),
  image('posters', '14.jpeg', 'Marketing that moves', 'Creative digital marketing design'),
  image('posters', '9.jpeg', 'Edufix — New career', 'Education campaign poster'),
  image('posters', '1.jpeg', 'BrandLumeo — Marketing', 'Social media promotional design'),

  image('branding', 'lafath-logo.jpeg', 'Lafath', 'Logo and visual identity'),
  image('branding', 'Elvessora_logo-trim.png', 'Elvessora', 'Existing brand logo'),
  image('branding', 'bestflowers_logo.jpeg', 'BestFlowers.ae', 'Logo and visual identity'),

  video('motion', 'eyetrack-preloader.mp4', 'Eyetrack — Preloader Animation', 'Brand intro motion graphics'),

  video('reels', 'IMG_9069.MOV', 'Reel 9069', 'Vertical social video'),
  video('reels', 'IMG_8683.MOV', 'Reel 8683', 'Vertical social video'),
  video('reels', 'IMG_9243.MOV', 'Reel 9243', 'Vertical social video'),
  video('reels', 'IMG_6499.MOV', 'Reel 6499', 'Vertical social video'),
  video('reels', 'IMG_8457.MOV', 'Reel 8457', 'Vertical social video'),

  // Add only newly supplied videos here (include the file extension).
  // video('motion', 'new-video.mp4', 'Project title', 'Short description', '/work/videos/thumbnail.jpg'),
  // video('reels', 'new-reel.mp4', 'Project title', 'Short description'),
]

