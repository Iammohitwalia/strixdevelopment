export type Tech = { name: string; icon: string | null; letter?: string };

export const techGroups: { title: string; items: Tech[] }[] = [
  {
    "title": "Platforms and CMS",
    "items": [
      {
        "name": "WordPress",
        "icon": "/tech/wordpress.svg"
      },
      {
        "name": "Shopify",
        "icon": "/tech/shopify.svg"
      },
      {
        "name": "Webflow",
        "icon": "/tech/webflow.svg"
      },
      {
        "name": "WooCommerce",
        "icon": "/tech/woocommerce.svg"
      },
      {
        "name": "Magento",
        "icon": "/tech/magento.svg"
      },
      {
        "name": "Wix",
        "icon": "/tech/wix.svg"
      },
      {
        "name": "PrestaShop",
        "icon": "/tech/prestashop.svg"
      },
      {
        "name": "Joomla",
        "icon": "/tech/joomla.svg"
      },
      {
        "name": "OpenCart",
        "icon": null,
        "letter": "O"
      },
      {
        "name": "Elementor",
        "icon": "/tech/elementor.svg"
      }
    ]
  },
  {
    "title": "Front end",
    "items": [
      {
        "name": "React",
        "icon": "/tech/react.svg"
      },
      {
        "name": "Angular",
        "icon": "/tech/angular.svg"
      },
      {
        "name": "Vue.js",
        "icon": "/tech/vue-js.svg"
      },
      {
        "name": "JavaScript",
        "icon": "/tech/javascript.svg"
      },
      {
        "name": "HTML5",
        "icon": "/tech/html5.svg"
      },
      {
        "name": "CSS3",
        "icon": "/tech/css3.svg"
      },
      {
        "name": "Flutter",
        "icon": "/tech/flutter.svg"
      }
    ]
  },
  {
    "title": "Back end",
    "items": [
      {
        "name": "Node.js",
        "icon": "/tech/node-js.svg"
      },
      {
        "name": "Express",
        "icon": "/tech/express.svg"
      },
      {
        "name": "PHP",
        "icon": "/tech/php.svg"
      },
      {
        "name": "Laravel",
        "icon": "/tech/laravel.svg"
      },
      {
        "name": "Django",
        "icon": "/tech/django.svg"
      }
    ]
  },
  {
    "title": "Databases and cloud",
    "items": [
      {
        "name": "MySQL",
        "icon": "/tech/mysql.svg"
      },
      {
        "name": "PostgreSQL",
        "icon": "/tech/postgresql.svg"
      },
      {
        "name": "MongoDB",
        "icon": "/tech/mongodb.svg"
      },
      {
        "name": "AWS",
        "icon": "/tech/aws.svg"
      },
      {
        "name": "Azure",
        "icon": "/tech/azure.svg"
      },
      {
        "name": "Google Cloud",
        "icon": "/tech/google-cloud.svg"
      }
    ]
  },
  {
    "title": "Design and collaboration",
    "items": [
      {
        "name": "Figma",
        "icon": "/tech/figma.svg"
      },
      {
        "name": "Photoshop",
        "icon": "/tech/photoshop.svg"
      },
      {
        "name": "Illustrator",
        "icon": "/tech/illustrator.svg"
      },
      {
        "name": "InDesign",
        "icon": null,
        "letter": "I"
      },
      {
        "name": "Canva",
        "icon": "/tech/canva.svg"
      },
      {
        "name": "Zeplin",
        "icon": null,
        "letter": "Z"
      },
      {
        "name": "Loom",
        "icon": "/tech/loom.svg"
      }
    ]
  },
  {
    "title": "Payments",
    "items": [
      {
        "name": "Stripe",
        "icon": "/tech/stripe.svg"
      },
      {
        "name": "PayPal",
        "icon": "/tech/paypal.svg"
      },
      {
        "name": "Razorpay",
        "icon": "/tech/razorpay.svg"
      }
    ]
  }
];
