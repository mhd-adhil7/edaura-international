/**
 * Central image manifest. Every image is stored locally as WebP with known
 * intrinsic dimensions so layouts never shift while assets load.
 */
const image = (folder, file, width, height, alt, small = false) => ({
  src: `/images/${folder}/${file}.webp`,
  ...(small ? { srcSet: `/images/${folder}/${file}-900.webp 900w, /images/${folder}/${file}.webp ${width}w` } : {}),
  width,
  height,
  alt,
})

export const images = {
  'hero-students': image('hero', 'hero-students', 1400, 1750, 'Two international students reading together on a university campus lawn', true),
  'hero-portrait': image('hero', 'hero-portrait', 900, 1150, 'A student wearing a backpack on campus'),
  'hero-airport': image('hero', 'hero-airport', 1000, 1200, 'A traveller relaxing in an airport lounge before departure'),
  'hero-campus': image('hero', 'hero-campus', 1600, 1000, 'A wide view of a university campus and lawn', true),

  'students-group': image('students', 'students-group', 1800, 1200, 'A group of university students smiling together outdoors', true),
  'students-lawn': image('students', 'students-lawn', 1800, 1200, 'Students sitting and talking on a campus lawn', true),
  'students-collaboration': image('students', 'students-collaboration', 1800, 1200, 'Students collaborating around a table with laptops', true),
  'students-city': image('students', 'students-city', 1800, 1150, 'Friends overlooking a city at sunset', true),
  'students-graduation': image('students', 'students-graduation', 1800, 1150, 'Graduates celebrating together', true),
  'students-talking': image('students', 'students-talking', 1800, 1200, 'Students in conversation during a study session', true),
  'students-walking': image('students', 'students-walking', 1800, 1200, 'Students walking along a university campus path', true),
  'student-portrait': image('students', 'student-portrait', 900, 1125, 'A student with a backpack smiling at the camera'),
  'student-online': image('students', 'student-online', 1500, 1100, 'A student joining an online class from a laptop', true),
  'student-laptop': image('students', 'student-laptop', 1500, 1100, 'A student studying at a laptop', true),
  'students-classroom': image('students', 'students-classroom', 1800, 1150, 'Students attending a lecture in a modern classroom', true),

  'campus-main': image('campus', 'campus-main', 1800, 1100, 'A historic university campus building with a green lawn', true),
  'campus-library': image('campus', 'campus-library', 1600, 1100, 'A bright university library with tall bookshelves', true),
  'campus-building': image('campus', 'campus-building', 1600, 1100, 'A modern university building on a landscaped campus', true),
  'campus-quad': image('campus', 'campus-quad', 1600, 1100, 'Students walking across a campus quadrangle', true),
  'campus-hall': image('campus', 'campus-hall', 1600, 1100, 'A tiered university lecture theatre', true),

  'academy-online': image('academy', 'academy-online', 1700, 1100, 'An online learning session viewed on a laptop at a desk', true),
  'academy-professional': image('academy', 'academy-professional', 1700, 1100, 'Professionals studying together with laptops and notes', true),
  'academy-mentor': image('academy', 'academy-mentor', 1700, 1100, 'A one-to-one education counselling session', true),
  'academy-study': image('academy', 'academy-study', 1000, 1300, 'A close view of study notes beside a laptop'),

  'travel-airport': image('travel', 'travel-airport', 1700, 1100, 'A student waiting in an airport departure lounge', true),
  'travel-plane': image('travel', 'travel-plane', 1700, 1100, 'An aeroplane wing above clouds at sunset', true),
  'travel-backpacker': image('travel', 'travel-backpacker', 1700, 1100, 'A traveller with a backpack looking over a mountain lake', true),
  'travel-departure': image('travel', 'travel-departure', 1700, 1100, 'An airport terminal at sunset', true),

  'assistance-finance': image('assistance', 'assistance-finance', 1700, 1100, 'Education finance documents, a calculator and a laptop', true),
  'assistance-currency': image('assistance', 'assistance-currency', 1700, 1100, 'International currency notes arranged on a surface', true),
  'assistance-handshake': image('assistance', 'assistance-handshake', 1700, 1100, 'A handshake during a professional consultation', true),
  'assistance-insurance': image('assistance', 'assistance-insurance', 1700, 1100, 'A calculator and financial paperwork on a desk', true),
  'assistance-meeting': image('assistance', 'assistance-meeting', 1700, 1100, 'A team meeting around a table', true),

  'about-consultation': image('about', 'about-consultation', 1700, 1200, 'An education counsellor speaking with a student', true),
  'about-team': image('about', 'about-team', 1700, 1100, 'Colleagues reviewing plans around a table', true),
  'about-library': image('about', 'about-library', 1600, 1200, 'A quiet library reading room', true),
  'about-office': image('about', 'about-office', 1600, 1100, 'A collaborative conversation in a bright office', true),

  'student-01': image('testimonials', 'student-01', 900, 1100, 'Representative portrait of a student'),
  'student-02': image('testimonials', 'student-02', 900, 1100, 'Representative portrait of a student'),
  'student-03': image('testimonials', 'student-03', 900, 1100, 'Representative portrait of a student'),
  'student-04': image('testimonials', 'student-04', 900, 1100, 'Representative portrait of a student'),
}
