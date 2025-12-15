// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Chapter 1: Foundations of Physical AI',
      items: [
        'chapter-1-foundations/lesson-1',
        'chapter-1-foundations/lesson-2',
        'chapter-1-foundations/lesson-3',
        'chapter-1-foundations/lesson-4'
      ],
    },
    {
      type: 'category',
      label: 'Chapter 2: ROS 2 – The Robotic Nervous System',
      items: [
        'chapter-2-ros2/lesson-1',
        'chapter-2-ros2/lesson-2',
        'chapter-2-ros2/lesson-3',
        'chapter-2-ros2/lesson-4'
      ],
    },
    {
      type: 'category',
      label: 'Chapter 3: Digital Twins (Gazebo & Unity)',
      items: [
        'chapter-3-digital-twins/lesson-1',
        'chapter-3-digital-twins/lesson-2',
        'chapter-3-digital-twins/lesson-3',
        'chapter-3-digital-twins/lesson-4'
      ],
    },
    {
      type: 'category',
      label: 'Chapter 4: AI Robot Brain (NVIDIA Isaac)',
      items: [
        'chapter-4-nvidia-isaac/lesson-1',
        'chapter-4-nvidia-isaac/lesson-2',
        'chapter-4-nvidia-isaac/lesson-3',
        'chapter-4-nvidia-isaac/lesson-4'
      ],
    },
    {
      type: 'category',
      label: 'Chapter 5: Vision-Language-Action & Humanoids',
      items: [
        'chapter-5-vla-humanoids/lesson-1',
        'chapter-5-vla-humanoids/lesson-2',
        'chapter-5-vla-humanoids/lesson-3',
        'chapter-5-vla-humanoids/lesson-4'
      ],
    },
  ],
};

export default sidebars;