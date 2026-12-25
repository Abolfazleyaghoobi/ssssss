export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiDocumentationItem {
  id: string;
  title: string;
  description: string;
  method: ApiMethod;
  api_route: string;
  body_request: unknown;
  body_response: unknown;
  note?: string;

  role: "user" | "admin";
}

export const apiData: ApiDocumentationItem[] = [
  {
    id: "add-course-to-path",
    title: "اضافه کردن دوره به مسیر",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course_path/add_course",
    method: "POST",
    role: "admin",

    note: " ارسال توکن ادمین اصلی الزامیست و اینکه ایدی ها باید عدد باشن  ",

    body_request: {
      pathId: 1,
      courseId: 2,
      number_course_tutorial: 1,
    },

    body_response: {
      success: true,
      message: "addCourseToPath successfully",
      data: {
        // id: 1,
        // username: "john_doe",
        // email: "john@example.com",
        // createdAt: "2026-11-26T10:00:00.000Z"
      },
    },
  },

  {
    id: "get-course-path",
    title: "دریافت دوره های یک  مسیر",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/get_course_path",
    method: "POST",

    note: "عدد باشه ایدی ها ",
    role: "admin",
    body_request: {
      pathId: 1,
    },

    body_response: {
      success: true,
      data: [
        [
          {
            id: 29,
            numberSort: 1,
            course: {
              id: 14,
              title: "ali",
              description: "آموزش TypeScript از مقدماتی تا پیشرفته",
              image_ulr: "/uploads/6971989c-4c51-4a75-a80e-84aaa333285f.webp",
              is_published: "yes",
              created_at: "2026-11-26T03:05:30.073Z",
              updated_at: "2026-11-26T03:05:30.073Z",
              deleted_at: null,
            },
          },
          {
            id: 32,
            numberSort: 3,
            course: {
              id: 13,
              title: "ali",
              description: "آموزش TypeScript از مقدماتی تا پیشرفته",
              image_ulr: "/uploads/ec1dde98-7483-405d-8bd1-bdcc6093429f.webp",
              is_published: "yes",
              created_at: "2026-11-26T03:05:24.716Z",
              updated_at: "2026-11-26T03:05:24.716Z",
              deleted_at: null,
            },
          },
        ],
      ],
    },
  },
  {
    id: "delete-course-to-path",
    title: "حذف کردن دوره از مسیر",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course_path/delete_course_path",
    method: "DELETE",

    note: "عدد باشه ایدی ها ",
    role: "admin",
    body_request: {
      coursePathListId: 1,
    },

    body_response: {
      success: true,
      message: "deleteCourseToPath successfully",
    },
  },
  {
    id: "change-course-number",
    title: "جابجا کردن دوره در مسیر",
    description:
      "ببین اگه روزی ترتیب دوره ها در مسیر جابجا شد میتونی به این مسیر درخواست بزنی ",
    api_route: "/api/course_path/change_course_path",
    method: "POST",
    role: "admin",
    note: "عدد باشه ایدی ها ",

    body_request: {
      fristID: 1,
      secondID: 23,
    },

    body_response: {
      success: true,
      message: "successfully",
    },
  },
  {
    id: "add-course",
    title: "ایجاد دوره ",
    description: "nothing",
    api_route: "/api/course/create_course",
    method: "POST",
    role: "admin",
    note: "ببین موقعی که یه دیتارو میخوای ارسال کنی یه فیلد برای کاور دوره به نام image_url. این تمام همونطوری که حاج حسین گفت ممکنه هر step ممکنه چندین تا عکس داشته باشه برا اوین باید یه فیلد داینامیک داشته باشی به نام step_*_images. ببین اون ستاره بجاش باید به ازای هر step  که ایجاد میشه عدد گذاشته بشه مثلا برای step شماره یک فیلدش از صفر شده میشه یعنی این step_0_images و اینکه یادت باشه همیشه از سفر شروع میشه برای ایجاد کردن step در هر دوره. و اینکه هر step حداکثر ۱۰ تا عکس رو میتونه بگیره .",

    body_request: {
      title: "دوره جامع آموزش TypeScript",
      description: "آموزش TypeScript از مقدماتی تا پیشرفته",
      is_published: "yes",
      steps: [
        {
          step_title: "مقدمات TypeScript",
          step_description: "آشنایی با TypeScript و تفاوت آن با JavaScript",
          project_description: "ساخت اولین پروژه TypeScript",
          rules_description: "تمرین و یادگیری مفاهیم پایه",
          is_published: "yes",
          is_free: "no or yes",
          links: [
            {
              link_title: "مستندات رسمی TypeScript",
              url: "https://www.typescriptlang.org/",
            },
            {
              link_title: "آموزش TypeScript",
              url: "https://www.typescriptlang.org/docs/",
            },
          ],
          Research: [
            {
              title: "بررسی تفاوت TypeScript و JavaScript",
            },
          ],
          Conference: [
            {
              title: "کنفرانس مقدماتی TypeScript",
            },
          ],
        },
        {
          step_title: "انواع داده‌ها",
          step_description: "آشنایی با String، Number، Boolean و Array",
          project_description: "ساخت یک سیستم مدیریت اطلاعات",
          rules_description: "استفاده صحیح از Type و Interface",
          is_published: "yes",
          links: [
            {
              link_title: "TypeScript Handbook",
              url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
            },
          ],
          Research: [
            {
              title: "بررسی Interface و Type در TypeScript",
            },
          ],
          Conference: [
            {
              title: "کنفرانس انواع داده‌ها",
            },
          ],
        },
      ],
    },

    body_response: {
      success: true,
      message: "successfully",

      body: {
        id: 17,
        title: "ali",
        description: "آموزش TypeScript از مقدماتی تا پیشرفته",
        image_ulr: "/uploads/a46663ac-22f7-4d3e-aa01-5bc65e87f2ed.webp",
        is_published: "yes",
        created_at: "2026-11-26T16:59:34.943Z",
        updated_at: "2026-11-26T16:59:34.943Z",
        deleted_at: null,
      },
    },
  },
  {
    id: "get-course",
    title: "دریافت دوره با ایدی",
    description: "nothing",
    api_route: "/api/course/:id",
    method: "GET",
    role: "admin",
    note: "عدد باشه ایدی ها ",

    body_request: {},

    body_response: {
      success: true,

      message: {
        id: 17,
        title: "ali",
        description: "آموزش TypeScript از مقدماتی تا پیشرفته",
        image_ulr: "/uploads/a46663ac-22f7-4d3e-aa01-5bc65e87f2ed.webp",
        is_published: "yes",
        steps: [
          {
            id: 11,
            step_title: "مقدمات TypeScript",
            step_description: "آشنایی با TypeScript و تفاوت آن با JavaScript",
            project_description: "ساخت اولین پروژه TypeScript",
            rules_description: "تمرین و یادگیری مفاهیم پایه",
            is_published: "yes",
            links: [
              {
                id: 17,
                link_title: "مستندات رسمی TypeScript",
                url: "https://www.typescriptlang.org/",
                created_at: "2026-11-26T16:59:34.969Z",
                updated_at: "2026-11-26T16:59:34.969Z",
                deleted_at: null,
              },
              {
                id: 18,
                link_title: "آموزش TypeScript",
                url: "https://www.typescriptlang.org/docs/",
                created_at: "2026-11-26T16:59:34.972Z",
                updated_at: "2026-11-26T16:59:34.972Z",
                deleted_at: null,
              },
            ],
            image: [
              {
                id: 11,
                url: "/uploads/425bf866-3da9-4c8a-816a-42927c79ccae.webp",
                created_at: "2026-11-26T16:59:34.984Z",
                updated_at: "2026-11-26T16:59:34.984Z",
                deleted_at: null,
              },
            ],
            Research: [
              {
                id: 11,
                title: "بررسی تفاوت TypeScript و JavaScript",
                created_at: "2026-11-26T16:59:34.977Z",
                updated_at: "2026-11-26T16:59:34.977Z",
                deleted_at: null,
              },
            ],
            Conference: [
              {
                id: 11,
                title: "کنفرانس مقدماتی TypeScript",
                created_at: "2026-11-26T16:59:34.980Z",
                updated_at: "2026-11-26T16:59:34.980Z",
                deleted_at: null,
              },
            ],
            created_at: "2026-11-26T16:59:34.962Z",
            updated_at: "2026-11-26T16:59:34.962Z",
            deleted_at: null,
          },
          {
            id: 12,
            step_title: "انواع داده‌ها",
            step_description: "آشنایی با String، Number، Boolean و Array",
            project_description: "ساخت یک سیستم مدیریت اطلاعات",
            rules_description: "استفاده صحیح از Type و Interface",
            is_published: "yes",
            links: [
              {
                id: 19,
                link_title: "TypeScript Handbook",
                url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
                created_at: "2026-11-26T16:59:34.990Z",
                updated_at: "2026-11-26T16:59:34.990Z",
                deleted_at: null,
              },
            ],
            image: [
              {
                id: 12,
                url: "/uploads/6dff3ccd-353d-4422-aa40-98667891cbec.webp",
                created_at: "2026-11-26T16:59:34.996Z",
                updated_at: "2026-11-26T16:59:34.996Z",
                deleted_at: null,
              },
            ],
            Research: [
              {
                id: 12,
                title: "بررسی Interface و Type در TypeScript",
                created_at: "2026-11-26T16:59:34.993Z",
                updated_at: "2026-11-26T16:59:34.993Z",
                deleted_at: null,
              },
            ],
            Conference: [
              {
                id: 12,
                title: "کنفرانس انواع داده‌ها",
                created_at: "2026-11-26T16:59:34.995Z",
                updated_at: "2026-11-26T16:59:34.995Z",
                deleted_at: null,
              },
            ],
            created_at: "2026-11-26T16:59:34.987Z",
            updated_at: "2026-11-26T16:59:34.987Z",
            deleted_at: null,
          },
        ],
        created_at: "2026-11-26T16:59:34.943Z",
        updated_at: "2026-11-26T16:59:34.943Z",
        deleted_at: null,
      },
    },
  },
  {
    id: "get-all-course",
    title: "دریافت تمام دوره ها ",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/getAll_course",
    method: "GET",
    role: "admin",
    note: "عدد باشه ایدی ها ",

    body_request: {},

    body_response: {
      success: true,

      message: [
        {
          id: 1,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/21c34f64-c9b6-403b-8083-82cd9970e58f.webp",
          is_published: "no",
          created_at: "2026-11-24T13:54:56.859Z",
          updated_at: "2026-11-24T13:54:56.859Z",
          deleted_at: null,
        },
        {
          id: 2,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/4b1cb37f-6e21-477d-8f96-8db77ab472d7.webp",
          is_published: "no",
          created_at: "2026-11-24T14:33:53.291Z",
          updated_at: "2026-11-24T14:33:53.291Z",
          deleted_at: null,
        },
        {
          id: 3,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/5015faa2-ed43-4443-98fd-73fe7cc1574b.webp",
          is_published: "no",
          created_at: "2026-11-24T14:39:26.684Z",
          updated_at: "2026-11-24T14:39:26.684Z",
          deleted_at: null,
        },
        {
          id: 5,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/998797cd-0035-4f23-8cd9-74350c2e1b39.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:43.240Z",
          updated_at: "2026-11-24T16:44:43.240Z",
          deleted_at: null,
        },
        {
          id: 6,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/931e4ddd-66f3-4335-9221-7374dc877625.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:45.905Z",
          updated_at: "2026-11-24T16:44:45.905Z",
          deleted_at: null,
        },
        {
          id: 7,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/eeda302a-3f96-4f40-8fe8-33f96242c806.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:46.536Z",
          updated_at: "2026-11-24T16:44:46.536Z",
          deleted_at: null,
        },
        {
          id: 8,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/26755fea-a78d-493f-8887-527d542eeb97.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:46.886Z",
          updated_at: "2026-11-24T16:44:46.886Z",
          deleted_at: null,
        },
        {
          id: 9,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/27eabc5e-8333-4cbb-89ba-a8334acfc4af.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:47.236Z",
          updated_at: "2026-11-24T16:44:47.236Z",
          deleted_at: null,
        },
        {
          id: 10,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/0f48f07e-b4a0-4694-9b02-808f9ec2678d.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:47.758Z",
          updated_at: "2026-11-24T16:44:47.758Z",
          deleted_at: null,
        },
        {
          id: 11,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/5bef6631-1761-4ddb-92bc-d7d6ae218d8f.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:48.588Z",
          updated_at: "2026-11-24T16:44:48.588Z",
          deleted_at: null,
        },
        {
          id: 13,
          title: "ali",
          description: "آموزش TypeScript از مقدماتی تا پیشرفته",
          image_ulr: "/uploads/ec1dde98-7483-405d-8bd1-bdcc6093429f.webp",
          is_published: "yes",
          created_at: "2026-11-26T03:05:24.716Z",
          updated_at: "2026-11-26T03:05:24.716Z",
          deleted_at: null,
        },
        {
          id: 14,
          title: "ali",
          description: "آموزش TypeScript از مقدماتی تا پیشرفته",
          image_ulr: "/uploads/6971989c-4c51-4a75-a80e-84aaa333285f.webp",
          is_published: "yes",
          created_at: "2026-11-26T03:05:30.073Z",
          updated_at: "2026-11-26T03:05:30.073Z",
          deleted_at: null,
        },
        {
          id: 15,
          title: "ali",
          description: "آموزش TypeScript از مقدماتی تا پیشرفته",
          image_ulr: "/uploads/799c7eae-12e8-4668-8e12-1d251c86c8ad.webp",
          is_published: "yes",
          created_at: "2026-11-26T16:57:36.166Z",
          updated_at: "2026-11-26T16:57:36.166Z",
          deleted_at: null,
        },
        {
          id: 16,
          title: "ali",
          description: "آموزش TypeScript از مقدماتی تا پیشرفته",
          image_ulr: "/uploads/a1937851-cdd7-4c0c-a15a-d90926f309d0.webp",
          is_published: "yes",
          created_at: "2026-11-26T16:59:24.596Z",
          updated_at: "2026-11-26T16:59:24.596Z",
          deleted_at: null,
        },
        {
          id: 17,
          title: "ali",
          description: "آموزش TypeScript از مقدماتی تا پیشرفته",
          image_ulr: "/uploads/a46663ac-22f7-4d3e-aa01-5bc65e87f2ed.webp",
          is_published: "yes",
          created_at: "2026-11-26T16:59:34.943Z",
          updated_at: "2026-11-26T16:59:34.943Z",
          deleted_at: null,
        },
      ],
    },
  },
  {
    id: "delet-course",
    title: "حذف دوره ",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/delete_course/:id",
    method: "DELETE",
    role: "admin",
    note: "یادت باشه با حذف تمام step هاشم حذف میشه",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "delet-course-step",
    title: "حذف step ",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/:courseId/steps/:stepId",
    method: "DELETE",
    role: "admin",
    note: "nothing",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "delet-course-step-link",
    title: "حذف step  link",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/steps/:stepId/links/:linkId",
    method: "DELETE",
    role: "admin",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "delet-course-step-research",
    title: "حذف step  تحقیق",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/steps/:stepId/research/:researchId",
    method: "DELETE",
    role: "admin",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "delet-course-step-confrence",
    title: "حذف step  کنفرانس",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/steps/:stepId/conferences/:conferenceId",
    method: "DELETE",
    role: "admin",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "delet-course-step-image",
    title: "حذف step  عکس",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/steps/:stepId/images/:imageId",
    method: "DELETE",
    role: "admin",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,
      message: "course deleted successfully",
    },
  },
  {
    id: "update-course",
    title: "اپدیت کردن دوره ",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/update_course/:id",
    method: "PATCH",
    role: "admin",

    note: "و اینکه برای اپدیت کردن عکس دوره به این فیلد image_ulr فایل رو بده و درخواست تتو بزن ",

    body_request: {
      title: "string",
      description: "string",
      is_published: "yes or no",
    },

    body_response: {
      success: true,
      message: "course update successfully",
    },
  },
  {
    id: "update-step",
    title: "اپدیت کردن step ",
    description: "به این روت درخواست بزن ",
    api_route: "/api/course/update_course/:id",
    method: "PATCH",
    role: "admin",

    note: "و اینکه فرقی نمیکنه کدوم فیلد رو میخوای اپدیت کنی اما ایدی الزامیه ",

    body_request: {
      steps: [
        {
          id: "step id",
          step_title: "string",
          step_description: "string",
          project_description: "string",
          rules_description: "string",
          is_published: "yes or no",
        },
      ],
    },

    body_response: {
      success: true,
      message: "course update successfully",
    },
  },
  {
    id: "update-step-link-research-contre nce",
    title: "اپدیت کردن لینک وتحفیق کنفرانس ",
    description: "عشق مایی اقا ممد",
    api_route: "/api/course/update_course/:id",
    method: "PATCH",
    role: "admin",

    note: "و اینکه فرقی نمیکنه کدوم فیلد رو میخوای اپدیت کنی اما ایدی الزامیه و ایدی به step اشاره داره",

    body_request: {
      steps: [
        {
          id: 1,
          links: [
            {
              id: 1,
              link_title: "لینک ویرایش‌شده",
              url: "https://example.com",
            },
            {
              link_title: "لینک جدید",
              url: "https://google.com",
            },
          ],
          Research: [
            {
              id: 1,
              title: "تحقیق ویرایش‌شده",
            },
          ],
          Conference: [
            {
              id: 1,
              title: "کنفرانس ویرایش‌شده",
            },
          ],
        },
      ],
    },

    body_response: {
      success: true,
      message: "course update successfully",
    },
  },
  {
    id: "update-step-image",
    title: "اپدیت کردن step عکس",
    description: "عشق مایی اقا ممد",
    api_route: "/api/course/update_course/:id",
    method: "PATCH",
    role: "admin",

    note: "و اینکه فرقی نمیکنه کدوم فیلد رو میخوای اپدیت کنی اما ایدی الزامیه و ایدی به step اشاره داره. و همونطوری که قبلا بهت گفتم عکس های هر step داخل فیلد step_*_images گذاشته میشن و همچنین گفتم که اگر step شماره یک باشه باید فیلد عکس برابر با step_0_images باشه. و اگه خواستی عکس یک step رو عوض کنی باید فیلد رو step_*_images اینطوری بزاری",

    body_request: {
      steps: [
        {
          id: 1,
        },
      ],
    },

    body_response: {
      success: true,
      message: "course update successfully",
    },
  },
  {
    id: "get-project-step-user",
    title: "دریافت پروژه های یک stepاز کاربر ",
    description: "عشق مایی اقا ممد",
    api_route: "/api/study_desk/admin/projects",
    method: "GET",
    role: "admin",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,

      message: "Projects retrieved successfully",
      data: [
        {
          user: {
            id: "47",
            name: "aiii1212",
            phone: "09917891297",
            role: "user",
          },
          id: "4",
          url: "/upload/archives/main robat.zip",
          rating: 2,
          created_at: "2026-12-02T19:19:41.671Z",
          status: "approved",
        },
        {
          user: {
            id: "47",
            name: "aiii1212",
            phone: "09917891297",
            role: "user",
          },
          id: "3",
          url: "/upload/archives/main robat.zip",
          rating: null,
          created_at: "2026-12-02T17:41:14.668Z",
          status: "pending",
        },
      ],
    },
  },
  {
    id: "send-feedback-project-step-user",
    title: "ارسال پیام و نمره دادن به کاربر ",
    description: "عشق مایی اقا ممد",
    api_route: "/api/study_desk/admin/projects/:projectId/review",
    method: "POST",
    role: "admin",

    note: `

    export enum ProjectStatus {
  PENDING = "pending",
  UNDER_REVIEW = "under-review",
  NEEDS_REVISION = "needs-revision",
  APPROVED = "approved",
}
    `,

    body_request: {
      rating: 5,
      status: "approved",
      adminMessage: "Great job! Your project has been approved.",
      images: "file image",
    },

    body_response: {
      success: true,

      message: "Project reviewed successfully",
      data: {
        id: "3",
        url: "/upload/archives/main robat.zip",
        rating: 1,
        status: "approved",
        adminMessage: "asdfasdf",
        attachments: [
          {
            id: "3",
            url: "/upload/f904a546-21fd-47fc-a533-8c114f7696fd.webp",
            created_at: "2026-12-03T15:18:16.345Z",
          },
        ],
        created_at: "2026-12-02T17:41:14.668Z",
        updated_at: "2026-12-03T15:18:16.000Z",
      },
    },
  },
  {
    id: "get-conferences-user-step",
    title: "دریافت کنفرانس های کاربر",
    description: "عشق مایی اقا ممد",
    api_route: "/api/study_desk/admin/conferences",
    method: "GET",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      success: true,

      message: "Conferences retrieved successfully",
      data: [
        {
          user: {
            id: "47",
            name: "aiii1212",
            phone: "09917891297",
            role: "user",
          },
          id: "1",
          url: "/upload/audio/73fc4457-6f5d-4a4f-8b4d-840594d9ccc4.mp3",
          rating: 2,
          status: "needs-revision",
          adminMessage: "کیفیت صدا پایین است.",
          created_at: "2026-12-02T19:24:16.908Z",
        },
      ],
    },
  },
  {
    id: "send-feedback-user-conferences",
    title: "ارسال پیام و نمرده دادن به کاربر",
    description: "عشق مایی اقا ممد",
    api_route: "/api/study_desk/admin/conferences/:conferenceId/review",
    method: "POST",
    role: "admin",

    note: `

  export enum ConferenceStatus {
  PENDING = "pending",
  UNDER_REVIEW = "under-review",
  NEEDS_REVISION = "needs-revision",
  APPROVED = "approved",
}

    `,

    body_request: {
      rating: 2,
      status: "needs-revision",
      adminMessage: "کیفیت صدا پایین است.",
    },

    body_response: {
      success: true,

      message: "Conference reviewed successfully",
      data: {
        id: "1",
        url: "/upload/audio/73fc4457-6f5d-4a4f-8b4d-840594d9ccc4.mp3",
        rating: 2,
        status: "needs-revision",
        adminMessage: "کیفیت صدا پایین است.",
        created_at: "2026-12-02T19:24:16.908Z",
        updated_at: "2026-12-03T14:46:09.000Z",
      },
    },
  },

  {
    id: "createNotif",
    title: "ایجاد اعلان ",
    description: "حتما به ی  سر به گروه بک اند بزن ",
    api_route: "/api/notification/admin/notifications",
    method: "POST",
    role: "admin",

    note: "ببین موقعی که ادمین برتر میخواد یه نوتیف برای یه کابر خاص بفرسته یا برای چند کاربر منتخب بفرسته باید ایدی کاربر رو داخل فیلد audience_ids_user در قالب ارایه بهم ارسال کن و اگه ادمین برتر برا همه نوتیف ارسال کرد نیاز نیست این فیلد رو audience_ids_user برام بفرستی",

    body_request: {
      sender_name: "admin",
      title: "تست اعلان",
      content: [
        {
          type: "text",
          value: "First paragraph",
        },
        {
          type: "image",
          url: "/uploads/notifications/image.webp",
          alt: "Announcement image",
        },
        {
          type: "text",
          value: "Second paragraph",
        },
      ],
      audience_type: "all OR user",
      audience_ids_user: ["23"],
    },

    body_response: {
      success: true,

      message: "notification created successfully",
    },
  },
  {
    id: "getnotif",
    title: "گرفتن اعلان ",
    description: "",
    api_route: "/api/notification/admin/notifications",
    method: "GET",
    role: "admin",

    note: "ببین من نوتیف هارو در قالب ارایه بهت میدم و هر ابجکت فیلد user و audience_type رو داره اگه فیلد user ارایه داشت و فیلد audience_type هم برابر با user بود یعنی اینکه ادمین اون نوتیف رو برای اون اشخاص ارسال کرده اما اگه فیلد user خالی بود و فیلد audience_type برابر با all بود یعنی اون نوتیف برای همه ارسال شده است",

    body_request: {},

    body_response: {
      success: true,

      data: [
        {
          id: 29,
          title: "اطلاعیه جدید",
          audience_type: "user",
          users: ["po333", "ابوالفضل یعقوبی"],
        },
        {
          id: 30,
          title: "اطلاعیه جدید",
          audience_type: "all",
          users: [],
        },
        {
          id: 31,
          title: "اطلاعیه جدید",
          audience_type: "all",
          users: [],
        },
      ],
    },
  },
  {
    id: "getnotifID",
    title: "گرفتن اعلان با ایدی",
    description: "",
    api_route: "/api/notification/admin/notifications/:id",
    method: "GET",
    role: "admin",

    note: "اگه داخل ابجکت data فیلد audience_type برابر با user باشد یعنی اون فیلد برای کاربر یا کاربران منتخب ارسال شده و اگه برابر با all باشد یعنی برای همه ارسال شده است",

    body_request: {},

    body_response: {
      message: "notification  successfully",
      data: {
        id: 17,
        sender_name: "Admin",
        title: "اطلاعیه جدید",
        content: [
          {
            type: "text",
            value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
          },
          {
            type: "image",
            url: "https://example.com/notification.webp",
            alt: "تصویر اطلاعیه",
          },
          {
            type: "text",
            value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
          },
        ],
        audience_type: "user",
        created_by: "3",
        created_at: "2026-12-06T16:35:21.256Z",
        deleted_at: null,
      },
    },
  },
  {
    id: "deletenotifID",
    title: "حذف کردن نوتیف با ایدی",
    description: "",
    api_route: "/api/notification/admin/notifications/:id",
    method: "DELETE",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      message: "notification delete successfully",
    },
  },
  {
    id: "updatenotifID",
    title: "اپدیت کردن نوتیف",
    description: "",
    api_route: "/api/notification/admin/notifications/:notifID",
    method: "PATCH",
    role: "admin",

    note: "",

    body_request: {
      id: 24,
      sender_name: "Admin",
      title: "اطلاعیه ali",
      content: [
        {
          type: "text",
          value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
        },
        {
          type: "text",
          value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
        },
        {
          type: "text",
          value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
        },
        {
          type: "text",
          value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
        },
      ],
      audience_type: "user",
    },

    body_response: {
      message: "notification update successfully",
      data: {
        id: 24,
        sender_name: "Admin",
        title: "اطلاعیه ali",
        content: [
          {
            type: "text",
            value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
          },
          {
            type: "text",
            value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
          },
          {
            type: "text",
            value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
          },
          {
            type: "text",
            value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
          },
        ],
        audience_type: "user",
        created_by: "3",
        created_at: "2026-12-06T19:04:52.297Z",
        deleted_at: null,
      },
    },
  },
  {
    id: "getAllTransactionUser",
    title: "دریافت تراکنش های کاربران ",
    description: "",
    api_route: "/api/transaction/get_all_transaction",
    method: "GET",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      data: [
        {
          id: "10",
          type: "green",
          step_blancs: 12,
          payment_blance: "0.00",
          status_transactin: "approved",
          message_admin: "2323",
          user: {
            id: "116",
            username: "user001",
            phone: "09120000001",
            role: "user",
            status: "active",
            level: 2,
            changeNumber: false,
            step_balance: 48,
            step_balance_green: 35,
            step_balance_purple: 34,
            profile: null,
            phone_verified_at: null,
            last_active_at: null,
            created_at: "2026-12-17T16:55:30.235Z",
            updated_at: "2026-12-20T04:11:55.000Z",
            deleted_at: null,
          },
          images: [],
          created_at: "2026-12-20T03:20:41.312Z",
          updated_at: "2026-12-20T03:20:41.312Z",
        },
        {
          id: "11",
          type: "green",
          step_blancs: 12,
          payment_blance: "0.00",
          status_transactin: "approved",
          message_admin: "2323",
          user: {
            id: "116",
            username: "user001",
            phone: "09120000001",
            role: "user",
            status: "active",
            level: 2,
            changeNumber: false,
            step_balance: 48,
            step_balance_green: 35,
            step_balance_purple: 34,
            profile: null,
            phone_verified_at: null,
            last_active_at: null,
            created_at: "2026-12-17T16:55:30.235Z",
            updated_at: "2026-12-20T04:11:55.000Z",
            deleted_at: null,
          },
          images: [],
          created_at: "2026-12-20T03:28:38.175Z",
          updated_at: "2026-12-20T03:28:38.175Z",
        },
        {
          id: "12",
          type: "green",
          step_blancs: 12,
          payment_blance: "0.00",
          status_transactin: "approved",
          message_admin: "2323",
          user: {
            id: "116",
            username: "user001",
            phone: "09120000001",
            role: "user",
            status: "active",
            level: 2,
            changeNumber: false,
            step_balance: 48,
            step_balance_green: 35,
            step_balance_purple: 34,
            profile: null,
            phone_verified_at: null,
            last_active_at: null,
            created_at: "2026-12-17T16:55:30.235Z",
            updated_at: "2026-12-20T04:11:55.000Z",
            deleted_at: null,
          },
          images: [],
          created_at: "2026-12-20T03:29:30.123Z",
          updated_at: "2026-12-20T03:29:30.123Z",
        },
      ],
    },
  },
  {
    id: "approved",
    title: "تایید کردن تراکنش های کاربران ",
    description: "",
    api_route: "/api/transaction/accepted",
    method: "POST",
    role: "admin",

    note: "",

    body_request: {
      Tid: "1",
      userId: "116",
      statusT: "approved",
      message:
        "این پیام ادمین هست اختیاریه چه ارسال بشه چه نشه منظورم همین فیلد message هستش",
    },

    body_response: {
      data: {
        id: "13",
        type: "green",
        step_blancs: 12,
        payment_blance: "2131313.00",
        status_transactin: "approved",
        message_admin:
          "این پیام ادمین هست اختیاریه چه ارسال بشه چه نشه منظورم همین فیلد message هستش",
        created_at: "2026-12-20T05:19:55.758Z",
        updated_at: "2026-12-20T05:45:52.000Z",
      },
    },
  },
  {
    id: "sendBlance",
    title: "ارسال استپ به کاربر توسط ادمین ",
    description: "",
    api_route: "/api/transaction/add_blance_admin",
    method: "POST",
    role: "admin",

    note: "",

    body_request: {
      userID: "116",
      status: "approved",
      blance: "12",
      message:
        "این پیام ادمین هست اختیاریه چه ارسال بشه چه نشه منظورم همین فیلد message هستش",
    },

    body_response: {
      data: "success",
    },
  },
  {
    id: "addCard",
    title: "اضافه کردن شماره کارت ",
    description: "",
    api_route: "/api/card/create",
    method: "POST",
    role: "admin",

    note: "",

    body_request: {
      name: "ali",
      card_number: "6030701585268956",
    },

    body_response: {
      data: "success",
    },
  },
  {
    id: "updateCard",
    title: "اپدیت کردن کارت ",
    description: "",
    api_route: "/api/card/update/:id",
    method: "PATCH",
    role: "admin",

    note: "فرقی نداره که کدومش رو ارسال میکنی",

    body_request: {
      name: "ali",
      card_number: "6030701585268956",
    },

    body_response: {
      data: "success",
    },
  },
  {
    id: "getAll",
    title: "گرفتن کارت ها ",
    description: "ه",
    api_route: "/api/card",
    method: "GET",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      data: [
        {
          id: "1",
          name: "al00i",
          card_number: "6037701585260877",
          created_at: "2026-12-18T18:19:30.269Z",
          updated_at: "2026-12-18T18:23:52.000Z",
        },
      ],
    },
  },
  {
    id: "createpermissionIds",
    title: "ایجاد دسترسی ها ",
    description: "ه",
    api_route: "/api/permissions/create",
    method: "POST",
    role: "admin",

    note: "",

    body_request: {
      name: "createCourse",
    },

    body_response: {
      message: "دسترسی با موفقیت ایجاد شد",
      data: {
        id: "3",
        name: "createCourse",
        createdAt: "2026-12-24T19:34:22.717Z",
        updatedAt: "2026-12-24T19:34:22.717Z",
      },
    },
  },
  {
    id: "updatepermissionIds",
    title: "اپدیت دسترسی ها ",
    description: "ه",
    api_route: "/api/permissions/update/:id",
    method: "PATCH",
    role: "admin",

    note: "",

    body_request: {
      name: "createCourse",
    },

    body_response: {
      message: "دسترسی با موفقیت اپدیت شد",
      data: {
        id: "3",
        name: "createCourse",
        createdAt: "2026-12-24T19:34:22.717Z",
        updatedAt: "2026-12-24T19:34:22.717Z",
      },
    },
  },
  {
    id: "deletepermissionIds",
    title: "حذف دسترسی ها ",
    description: "ه",
    api_route: "/api/permissions/delete/:id",
    method: "DELETE",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {},
  },
  {
    id: "getAllpermissionIds",
    title: "دریافت تمام دسترسی ها ",
    description: "ه",
    api_route: "/api/permissions/getAll",
    method: "GET",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      message: "لیست دسترسی\u200cها",
      data: [
        {
          id: "3",
          name: "23s1",
          createdAt: "2026-12-24T19:34:22.717Z",
          updatedAt: "2026-12-24T19:34:22.717Z",
        },
        {
          id: "2",
          name: "23s",
          createdAt: "2026-12-24T19:25:56.477Z",
          updatedAt: "2026-12-24T19:25:56.477Z",
        },
        {
          id: "1",
          name: "ali",
          createdAt: "2026-12-24T19:25:31.041Z",
          updatedAt: "2026-12-24T19:25:31.041Z",
        },
      ],
    },
  },
  {
    id: "createRoll",
    title: "ایجاد نقش",
    description: "ه",
    api_route: "/api/roles/create",
    method: "POST",
    role: "admin",

    note: "",

    body_request: {
      name: "ali",
      color: "#ff1245",
      permissionIds: ["1", "3", "5"],
    },

    body_response: {
      message: "رول با موفقیت ایجاد شد",
      data: {
        id: "2",
        name: "ali",
        color: "#ff1245",
        permissions: [
          {
            id: "1",
            name: "ali",
            createdAt: "2026-12-24T19:25:31.041Z",
            updatedAt: "2026-12-24T19:25:31.041Z",
          },
          {
            id: "3",
            name: "23s1",
            createdAt: "2026-12-24T19:34:22.717Z",
            updatedAt: "2026-12-24T19:34:22.717Z",
          },
        ],
        createdAt: "2026-12-24T19:41:58.299Z",
        updatedAt: "2026-12-24T19:41:58.299Z",
      },
    },
  },
  {
    id: "updateRoll",
    title: "اپدیت نقش",
    description: "ه",
    api_route: "/api/roles/update/:id",
    method: "PATCH",
    role: "admin",

    note: "",

    body_request: {
      name: "ali",
      color: "#ff1245",
      permissionIds: ["1", "3", "5"],
    },

    body_response: {
      message: "رول با موفقیت اپدیت شد",
      data: {
        id: "2",
        name: "ali",
        color: "#ff1245",
        permissions: [
          {
            id: "1",
            name: "ali",
            createdAt: "2026-12-24T19:25:31.041Z",
            updatedAt: "2026-12-24T19:25:31.041Z",
          },
          {
            id: "3",
            name: "23s1",
            createdAt: "2026-12-24T19:34:22.717Z",
            updatedAt: "2026-12-24T19:34:22.717Z",
          },
        ],
        createdAt: "2026-12-24T19:41:58.299Z",
        updatedAt: "2026-12-24T19:41:58.299Z",
      },
    },
  },
  {
    id: "deleteRoll",
    title: "حذف نقش",
    description: "ه",
    api_route: "/api/roles/delete/:id",
    method: "DELETE",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {},
  },
  {
    id: "updatePermissionsRoll",
    title: "اپدیت کردن دسترسی های یک نقش",
    description: "ه",
    api_route: "/api/roles/:id/permissions",
    method: "POST",
    role: "admin",

    note: "",

    body_request: {
      permissionIds: ["1"],
    },

    body_response: {
      message: "دسترسی\u200cها با موفقیت به رول اختصاص داده شدند",
      data: {
        id: "2",
        name: "ali",
        color: "#ff1245",
        permissions: [
          {
            id: "1",
            name: "ali",
            createdAt: "2026-12-24T19:25:31.041Z",
            updatedAt: "2026-12-24T19:25:31.041Z",
          },
        ],
        createdAt: "2026-12-24T19:41:58.299Z",
        updatedAt: "2026-12-24T19:41:58.299Z",
      },
    },
  },
  {
    id: "GelAllRoll",
    title: "دریافت تمام نقش ها",
    description: "ه",
    api_route: "/api/roles/getAll",
    method: "GET",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      message: "لیست رول\u200cها",
      data: [
        {
          id: "2",
          name: "ali",
          color: "#ff1245",
          permissions: [
            {
              id: "1",
              name: "ali",
              createdAt: "2026-12-24T19:25:31.041Z",
              updatedAt: "2026-12-24T19:25:31.041Z",
            },
          ],
          createdAt: "2026-12-24T19:41:58.299Z",
          updatedAt: "2026-12-24T19:41:58.299Z",
        },
        {
          id: "1",
          name: "23s",
          color: null,
          permissions: [
            {
              id: "1",
              name: "ali",
              createdAt: "2026-12-24T19:25:31.041Z",
              updatedAt: "2026-12-24T19:25:31.041Z",
            },
          ],
          createdAt: "2026-12-24T19:27:29.718Z",
          updatedAt: "2026-12-24T19:27:29.718Z",
        },
      ],
    },
  },
  {
    id: "banUser",
    title: "بن کردن کاربر",
    description: "ه",
    api_route: "/api/bans/ban",
    method: "POST",
    role: "admin",

    note: "",

    body_request: {
      userId: "15",
      message: "دلیل بن شدن کاربر",
    },

    body_response: {
      message: "کاربر با موفقیت بن شد",
      result: {
        user: {
          id: "137",
          username: "user022",
          status: "banned",
        },
        admin: {
          admin: "09917891296",
        },
        ban: {
          id: "7",
          userId: "137",
          message: "دلیل بن شدن کاربر",
          adminId: "3",
          created_at: "2026-12-25T19:45:05.224Z",
          updated_at: "2026-12-25T19:45:05.224Z",
        },
      },
    },
  },
  {
    id: "unbanUser",
    title: "بیرون اوردن از بن ",
    description: "ه",
    api_route: "/api/bans/unban",
    method: "POST",
    role: "admin",

    note: "",

    body_request: {
      userId: "15",
    },

    body_response: {
      message: "کاربر با موفقیت از حالت بن خارج شد",
      user: {
        id: "137",
        username: "user022",
        status: "active",
      },
    },
  },
  {
    id: "getAllbanUser",
    title: "لیست تمام کاربران بن شده ",
    description: "ه",
    api_route: "/api/bans/banned-users",
    method: "GET",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      message: "لیست کاربران بن شده",
      result: [
        {
          id: "2",
          userId: "116",
          message: "دلیل بن شدن کاربر",
          adminId: "system",
          user: {
            id: "116",
            username: "user001",
            phone: "09120000001",
            role: "user",
            status: "banned",
            level: 2,
            changeNumber: false,
            step_balance_green: 22,
            step_balance_purple: 46,
            profile: null,
            phone_verified_at: null,
            last_active_at: null,
            created_at: "2026-12-17T16:55:30.235Z",
            updated_at: "2026-12-25T17:12:07.000Z",
            deleted_at: null,
          },
          created_at: "2026-12-25T17:12:07.720Z",
          updated_at: "2026-12-25T17:12:07.720Z",
        },
        {
          id: "3",
          userId: "117",
          message: "دلیل بن شدن کاربر",
          adminId: "system",
          user: {
            id: "117",
            username: "user002",
            phone: "09120000002",
            role: "user",
            status: "banned",
            level: 3,
            changeNumber: false,
            step_balance_green: 0,
            step_balance_purple: 0,
            profile: null,
            phone_verified_at: null,
            last_active_at: null,
            created_at: "2026-12-17T16:55:30.235Z",
            updated_at: "2026-12-25T17:13:22.000Z",
            deleted_at: null,
          },
          created_at: "2026-12-25T17:13:22.661Z",
          updated_at: "2026-12-25T17:13:22.661Z",
        },
        {
          id: "4",
          userId: "118",
          message: "دلیل بن شدن کاربر",
          adminId: "system",
          user: {
            id: "118",
            username: "user003",
            phone: "09120000003",
            role: "user",
            status: "banned",
            level: 0,
            changeNumber: false,
            step_balance_green: 0,
            step_balance_purple: 0,
            profile: null,
            phone_verified_at: null,
            last_active_at: null,
            created_at: "2026-12-17T16:55:30.235Z",
            updated_at: "2026-12-25T17:13:50.000Z",
            deleted_at: null,
          },
          created_at: "2026-12-25T17:13:50.972Z",
          updated_at: "2026-12-25T17:13:50.972Z",
        },
        {
          id: "5",
          userId: "119",
          message: "دلیل بن شدن کاربر",
          adminId: "3",
          user: {
            id: "119",
            username: "user004",
            phone: "09120000004",
            role: "user",
            status: "banned",
            level: 0,
            changeNumber: false,
            step_balance_green: 0,
            step_balance_purple: 0,
            profile: null,
            phone_verified_at: null,
            last_active_at: null,
            created_at: "2026-12-17T16:55:30.235Z",
            updated_at: "2026-12-25T17:14:16.000Z",
            deleted_at: null,
          },
          created_at: "2026-12-25T17:14:16.950Z",
          updated_at: "2026-12-25T17:14:16.950Z",
        },
        {
          id: "6",
          userId: "148",
          message: "شما به دلایل امنیتی، مسدود شده\u200cاید.",
          adminId: "system",
          user: {
            id: "148",
            username: "asfdasdfasd",
            phone: "09915632156",
            role: "user",
            status: "banned",
            level: 0,
            changeNumber: false,
            step_balance_green: 5,
            step_balance_purple: 0,
            profile: {
              id: "27",
              user_id: "148",
              display_name: "asdfasdf",
              bio: null,
              github_url: null,
              portolio_url: null,
              avatar_url: null,
              banner_url: null,
              created_at: "2026-12-23T11:43:08.467Z",
              updated_at: "2026-12-23T11:43:08.467Z",
            },
            phone_verified_at: null,
            last_active_at: null,
            created_at: "2026-12-23T11:43:08.450Z",
            updated_at: "2026-12-25T19:18:20.000Z",
            deleted_at: null,
          },
          created_at: "2026-12-25T19:18:20.540Z",
          updated_at: "2026-12-25T19:18:20.540Z",
        },
      ],
    },
  },
  {
    id: "getInfoBanUser",
    title: "گرفتن جزیات بن شدن کاربر",
    description: "ه",
    api_route: "/api/bans/ban-info/:userId",
    method: "GET",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      message: "اطلاعات بن کاربر",
      result: {
        admin: {
          admin: "09917891296",
        },
        datail: {
          id: "8",
          userId: "137",
          message: "دلیل بن شدن کاربر",
          adminId: "3",
          user: {
            id: "137",
            username: "user022",
            phone: "09120000022",
            role: "user",
            status: "banned",
            level: 0,
            changeNumber: false,
            step_balance_green: 0,
            step_balance_purple: 0,
            profile: null,
            phone_verified_at: null,
            last_active_at: null,
            created_at: "2026-12-17T16:55:30.235Z",
            updated_at: "2026-12-25T19:50:06.000Z",
            deleted_at: null,
          },
          created_at: "2026-12-25T19:50:06.014Z",
          updated_at: "2026-12-25T19:50:06.014Z",
        },
      },
    },
  },
  {
    id: "getAllinfoUserForAdmin",
    title: "گرفتن تمام اطلاعات کاربران",
    description: "ه",
    api_route: "/api/profile/show",
    method: "GET",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      success: true,
      message: "User retrieved successfully",
      data: [
        {
          id: "148",
          username: "asfdasdfasd",
          phone: "09915632156",
          role: "user",
          status: "banned",
          level: 0,
          changeNumber: false,
          step_balance_green: 5,
          step_balance_purple: 0,
          profile: {
            id: "27",
            user_id: "148",
            display_name: "asdfasdf",
            bio: null,
            github_url: null,
            portolio_url: null,
            avatar_url: null,
            banner_url: null,
            created_at: "2026-12-23T11:43:08.467Z",
            updated_at: "2026-12-23T11:43:08.467Z",
          },
          study_desk_users: [
            {
              id: "57",
              steps: {
                id: 43,
                step_title: "3434434343",
                step_description: "4343443434343",
                project_description: "4343434434343",
                rules_description: null,
                is_published: "yes",
                is_free: "yes",
                created_at: "2026-12-23T16:31:19.087Z",
                updated_at: "2026-12-23T16:31:19.087Z",
                deleted_at: null,
              },
              projectRequired: true,
              conferenceRequired: false,
              step_blance_green: 0,
              step_blance_purple: 0,
              step_status: "active",
              created_at: "2026-12-23T16:31:41.679Z",
              updated_at: "2026-12-23T16:31:41.679Z",
              deleted_at: null,
            },
          ],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-23T11:43:08.450Z",
          updated_at: "2026-12-25T19:18:20.000Z",
          deleted_at: null,
        },
        {
          id: "116",
          username: "user001",
          phone: "09120000001",
          role: "user",
          status: "banned",
          level: 2,
          changeNumber: false,
          step_balance_green: 22,
          step_balance_purple: 46,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-25T17:12:07.000Z",
          deleted_at: null,
        },
        {
          id: "117",
          username: "user002",
          phone: "09120000002",
          role: "user",
          status: "banned",
          level: 3,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-25T17:13:22.000Z",
          deleted_at: null,
        },
        {
          id: "118",
          username: "user003",
          phone: "09120000003",
          role: "user",
          status: "banned",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-25T17:13:50.000Z",
          deleted_at: null,
        },
        {
          id: "119",
          username: "user004",
          phone: "09120000004",
          role: "user",
          status: "banned",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-25T17:14:16.000Z",
          deleted_at: null,
        },
        {
          id: "120",
          username: "user005",
          phone: "09120000005",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "121",
          username: "user006",
          phone: "09120000006",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "122",
          username: "user007",
          phone: "09120000007",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "123",
          username: "user008",
          phone: "09120000008",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "124",
          username: "user009",
          phone: "09120000009",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "125",
          username: "user010",
          phone: "09120000010",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "126",
          username: "user011",
          phone: "09120000011",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "127",
          username: "user012",
          phone: "09120000012",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "128",
          username: "user013",
          phone: "09120000013",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "129",
          username: "user014",
          phone: "09120000014",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "130",
          username: "user015",
          phone: "09120000015",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "131",
          username: "user016",
          phone: "09120000016",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "132",
          username: "user017",
          phone: "09120000017",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "133",
          username: "user018",
          phone: "09120000018",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "134",
          username: "user019",
          phone: "09120000019",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "135",
          username: "user020",
          phone: "09120000020",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "136",
          username: "user021",
          phone: "09120000021",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "137",
          username: "user022",
          phone: "09120000022",
          role: "user",
          status: "banned",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-25T19:50:06.000Z",
          deleted_at: null,
        },
        {
          id: "138",
          username: "user023",
          phone: "09120000023",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "139",
          username: "user024",
          phone: "09120000024",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "140",
          username: "user025",
          phone: "09120000025",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "141",
          username: "user026",
          phone: "09120000026",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "142",
          username: "user027",
          phone: "09120000027",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "143",
          username: "user028",
          phone: "09120000028",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "144",
          username: "user029",
          phone: "09120000029",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "145",
          username: "user030",
          phone: "09120000030",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: null,
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-17T16:55:30.235Z",
          deleted_at: null,
        },
        {
          id: "146",
          username: "YOUR_7AME",
          phone: "09917891252",
          role: "user",
          status: "active",
          level: 0,
          changeNumber: false,
          step_balance_green: 0,
          step_balance_purple: 0,
          profile: {
            id: "25",
            user_id: "146",
            display_name: "YOUR_DISPLAY_NAME",
            bio: null,
            github_url: null,
            portolio_url: null,
            avatar_url: null,
            banner_url: null,
            created_at: "2026-12-20T10:15:45.476Z",
            updated_at: "2026-12-20T10:15:45.476Z",
          },
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-20T10:15:45.447Z",
          updated_at: "2026-12-20T10:15:45.447Z",
          deleted_at: null,
        },
        {
          id: "147",
          username: "fatemeh",
          phone: "09914561236",
          role: "user",
          status: "active",
          level: 1,
          changeNumber: false,
          step_balance_green: 5553,
          step_balance_purple: 0,
          profile: {
            id: "26",
            user_id: "147",
            display_name: "فاطمه",
            bio: null,
            github_url: null,
            portolio_url: null,
            avatar_url: null,
            banner_url: "/upload/6f864550-81a7-460f-a615-5d3ec9ac084a.webp",
            created_at: "2026-12-20T13:10:14.051Z",
            updated_at: "2026-12-22T13:41:32.000Z",
          },
          study_desk_users: [],
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-20T13:10:14.045Z",
          updated_at: "2026-12-23T10:59:43.000Z",
          deleted_at: null,
        },
      ],
    },
  },
  {
    id: "addMentor",
    title: "اضافه کردن منتور",
    description: "ه",
    api_route: "/api/admin/add_mentor",
    method: "POST",
    role: "admin",

    note: "",

    body_request: {
      userId: "133",
      roleId: "2",
    },

    body_response: {
      message: "منتور با موفقیت ایجاد شد",
      result: {
        mentor: {
          id: "5",
          username: "user018",
          phone: "09120000018",
          password: "841038",
          role: {
            id: "2",
            name: "ali",
            color: "#ff1245",
            createdAt: "2026-12-24T19:41:58.299Z",
            updatedAt: "2026-12-24T19:41:58.299Z",
          },
          user: {
            id: "133",
            username: "user018",
            phone: "09120000018",
            role: "user",
            status: "active",
            level: 0,
            changeNumber: false,
            step_balance_green: 0,
            step_balance_purple: 0,
            phone_verified_at: null,
            last_active_at: null,
            created_at: "2026-12-17T16:55:30.235Z",
            updated_at: "2026-12-17T16:55:30.235Z",
            deleted_at: null,
          },
          created_at: "2026-12-25T19:57:39.195Z",
          updated_at: "2026-12-25T19:57:39.195Z",
          deleted_at: null,
        },
        generatedPassword: "841038",
      },
    },
  },
  {
    id: "updatePasswordMentor",
    title: "تغییر دادن رمز ورود منتور",
    description: "ه",
    api_route: "/api/admin/update_mentor_password",
    method: "PATCH",
    role: "admin",

    note: "",

    body_request: {
      mentorId: "1",
    },

    body_response: {
      message: "رمز عبور با موفقیت تغییر کرد",
      result: {
        message: "رمز عبور منتور با موفقیت تغییر کرد",
        mentorId: "5",
        newPassword: "197996",
      },
    },
  },
  {
    id: "changeRoleMentor",
    title: "تغییر دادن نقش منتور",
    description: "ه",
    api_route: "/api/admin/update_mentor_role",
    method: "PATCH",
    role: "admin",

    note: "",

    body_request: {
      mentorId: "1",
      roleId: "3",
    },

    body_response: {
      message: "رول منتور با موفقیت تغییر کرد",
      result: {
        message: "رول منتور با موفقیت تغییر کرد",
        mentorId: "5",
        role: {
          id: "1",
          name: "23s",
          color: null,
        },
      },
    },
  },
  {
    id: "deleteMentor",
    title: "حذف منتور",
    description: "ه",
    api_route: "/api/admin/delete_mentor/:id",
    method: "DELETE",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      message: "منتور با موفقیت حذف شد",
      mentorId: "5",
    },
  },
  {
    id: "getAllMentor",
    title: "گرفتن تمام منتور ها ",
    description: "ه",
    api_route: "/api/admin/show_all_mentor",
    method: "GET",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {
      message: "لیست منتور ها",
      result: [],
    },
  },
  {
    id: "logoutAdmin",
    title: "خارج شدن ادمین ",
    description: "ه",
    api_route: "/api/admin/auth/logout",
    method: "POST",
    role: "admin",

    note: "",

    body_request: {},

    body_response: {},
  },
  // users
  {
    id: "get-all-path",
    title: "دریافت تمام مسیر ها",
    description: "عشق مایی اقا ممد",
    api_route: "/api/global/getpath_user",
    method: "GET",
    role: "user",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,

      message: [
        {
          id: 14,
          key: "learning222",
          title: "asdfasdfasdf",
          description: "asdfasdfsadflasflkjashdflkj",
          image_ulr: "/uploads/728f17b1-e2a3-45bc-92ea-8b503c7c573a.webp",
          is_published: "no",
          created_at: "2026-11-24T16:15:25.557Z",
          updated_at: "2026-11-24T16:15:25.557Z",
          deleted_at: null,
        },
        {
          id: 15,
          key: "sdfsdfsdfsdf",
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/20b8d5bd-fa84-4841-b928-19f72216e048.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:43:29.938Z",
          updated_at: "2026-11-24T16:43:29.938Z",
          deleted_at: null,
        },
        {
          id: 16,
          key: "sdfsdfs33dfsdf",
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/ecfafd53-2f5f-4080-849b-7ddbcb6b0f63.webp",
          is_published: "yes",
          created_at: "2026-11-24T17:00:01.129Z",
          updated_at: "2026-11-24T17:00:01.129Z",
          deleted_at: null,
        },
      ],
    },
  },
  {
    id: "get-path-course",
    title: "دریافت دوره های یک مسیر ",
    description: "",
    api_route: "/api/global/get_course_path_user",
    method: "POST",
    role: "user",

    note: "nothing",

    body_request: { pathId: 11 },

    body_response: {
      success: true,

      messagge: [
        {
          id: 29,
          numberSort: 1,
          course: {
            id: 14,
            title: "ali",
            description: "آموزش TypeScript از مقدماتی تا پیشرفته",
            image_ulr: "/uploads/6971989c-4c51-4a75-a80e-84aaa333285f.webp",
            is_published: "yes",
            created_at: "2026-11-26T03:05:30.073Z",
            updated_at: "2026-11-26T03:05:30.073Z",
            deleted_at: null,
          },
        },
        {
          id: 32,
          numberSort: 3,
          course: {
            id: 13,
            title: "ali",
            description: "آموزش TypeScript از مقدماتی تا پیشرفته",
            image_ulr: "/uploads/ec1dde98-7483-405d-8bd1-bdcc6093429f.webp",
            is_published: "yes",
            created_at: "2026-11-26T03:05:24.716Z",
            updated_at: "2026-11-26T03:05:24.716Z",
            deleted_at: null,
          },
        },
      ],
    },
  },
  {
    id: "get-all-course",
    title: "دریافت دوره ها",
    description: "",
    api_route: "/api/global/getcourse_user",
    method: "GET",
    role: "user",

    note: "nothing",

    body_request: {},

    body_response: {
      success: true,

      messagge: [
        {
          id: 1,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/21c34f64-c9b6-403b-8083-82cd9970e58f.webp",
          is_published: "no",
          created_at: "2026-11-24T13:54:56.859Z",
          updated_at: "2026-11-24T13:54:56.859Z",
          deleted_at: null,
        },
        {
          id: 2,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/4b1cb37f-6e21-477d-8f96-8db77ab472d7.webp",
          is_published: "no",
          created_at: "2026-11-24T14:33:53.291Z",
          updated_at: "2026-11-24T14:33:53.291Z",
          deleted_at: null,
        },
        {
          id: 3,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/5015faa2-ed43-4443-98fd-73fe7cc1574b.webp",
          is_published: "no",
          created_at: "2026-11-24T14:39:26.684Z",
          updated_at: "2026-11-24T14:39:26.684Z",
          deleted_at: null,
        },
        {
          id: 5,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/998797cd-0035-4f23-8cd9-74350c2e1b39.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:43.240Z",
          updated_at: "2026-11-24T16:44:43.240Z",
          deleted_at: null,
        },
        {
          id: 6,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/931e4ddd-66f3-4335-9221-7374dc877625.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:45.905Z",
          updated_at: "2026-11-24T16:44:45.905Z",
          deleted_at: null,
        },
        {
          id: 7,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/eeda302a-3f96-4f40-8fe8-33f96242c806.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:46.536Z",
          updated_at: "2026-11-24T16:44:46.536Z",
          deleted_at: null,
        },
        {
          id: 8,
          title: "qweq22weqwe",
          description:
            "asfsadfsadfsadfsaمنتسیبمنتشسمینتبمنتیب کشمنستیبمنتشسکینبتنمستیبنتشسمنیبمسنیسشیبتdf",
          image_ulr: "/uploads/26755fea-a78d-493f-8887-527d542eeb97.webp",
          is_published: "yes",
          created_at: "2026-11-24T16:44:46.886Z",
          updated_at: "2026-11-24T16:44:46.886Z",
          deleted_at: null,
        },
      ],
    },
  },
  {
    id: "get-id-course",
    title: "دریافت دوره با ایدی",
    description: "",
    api_route: "/api/global/getcourse_user_i/:id",
    method: "GET",
    role: "user",

    note: "ببین اگه دقت کنی ارایه step رو نگاه کنی اونجا وصعیت هر استپ برای هر کاربر مشخصه داخل فیلد step_status.",

    body_request: {},

    body_response: {
      success: true,

      message: {
        id: 17,
        title: "ali",
        description: "آموزش TypeScript از مقدماتی تا پیشرفته",
        image_ulr: "/uploads/a46663ac-22f7-4d3e-aa01-5bc65e87f2ed.webp",
        is_published: "yes",
        steps: [
          {
            id: 11,
            step_title: "مقدمات TypeScript",
            step_status: "locked",
            is_purchased: false,
          },
          {
            id: 12,
            step_title: "انواع داده\u200cها",
            step_description: "آشنایی با String، Number، Boolean و Array",
            project_description: "ساخت یک سیستم مدیریت اطلاعات",
            rules_description: "استفاده صحیح از Type و Interface",
            is_published: "yes",
            links: [],
            image: [],
            Research: [],
            Conference: [],
            created_at: "2026-11-26T16:59:34.987Z",
            updated_at: "2026-12-01T19:05:30.501Z",
            deleted_at: null,
            is_purchased: true,
            step_status: "completed",
          },
        ],
        created_at: "2026-11-26T16:59:34.943Z",
        updated_at: "2026-12-03T14:51:16.000Z",
        deleted_at: null,
      },
    },
  },
  {
    id: "add_step_desk",
    title: "فعال کردن استپ",
    description:
      "اگه بنده جواب رو نگاه کنی یه فیلدی هست به نام step_blance_green و داخلش مقدار کسر شده استپی که باهاش استپ رو فعال کرده ذخیره میشه ",
    api_route: "/api/study_desk/add?type=green&isFree=no",
    method: "POST",
    role: "user",

    note: "ببین ایدی کاربر باید رشته باشه و ایدی قدم و دوره باید عدد باشن ",

    body_request: {
      user_id: "46",
      course_id: 17,
      step_id: 11,
    },

    body_response: {
      status: "success",
      message: "Study Desk User created successfully",
      data: {
        id: "49",
        steps: {
          id: 21,
          step_title: "شسیبیسب",
          step_description: "شسیبشسیبشسی",
          project_description: "شسیبشسیب",
          rules_description: "شسیبشسیب",
          is_published: "yes",
          created_at: "2026-12-16T05:44:19.586Z",
          updated_at: "2026-12-16T05:44:19.586Z",
          deleted_at: null,
        },
        user: {
          id: "116",
          username: "user001",
          phone: "09120000001",
          role: "user",
          status: "active",
          level: 2,
          changeNumber: false,
          step_balance: 48,
          step_balance_green: 47,
          step_balance_purple: 46,
          phone_verified_at: null,
          last_active_at: null,
          created_at: "2026-12-17T16:55:30.235Z",
          updated_at: "2026-12-20T05:50:18.000Z",
          deleted_at: null,
        },
        course: [
          {
            id: 26,
            title: "asdfasdfasdf",
            description: "aasdfasdfasdf",
            image_ulr: "/upload/780ff59c-68b9-4594-9f3d-9163e10871b9.webp",
            is_published: "yes",
            steps: [
              {
                id: 21,
                step_title: "شسیبیسب",
                step_description: "شسیبشسیبشسی",
                project_description: "شسیبشسیب",
                rules_description: "شسیبشسیب",
                is_published: "yes",
                created_at: "2026-12-16T05:44:19.586Z",
                updated_at: "2026-12-16T05:44:19.586Z",
                deleted_at: null,
              },
            ],
            created_at: "2026-12-14T16:34:14.884Z",
            updated_at: "2026-12-20T04:11:55.000Z",
            deleted_at: null,
          },
        ],
        projectRequired: true,
        conferenceRequired: false,
        step_blance_green: 1,
        step_blance_purple: 0,
        step_status: "active",
        created_at: "2026-12-20T05:54:11.733Z",
        updated_at: "2026-12-20T05:54:11.733Z",
        deleted_at: null,
      },
    },
  },
  {
    id: "add_project_step_user",
    title: "اپلود کردن پروژه",
    description: "",
    api_route: "/api/study_desk/upload_file",
    method: "POST",
    role: "user",

    note: "ببین ایدی کاربر باید رشته باشه و ایدی قدم و دوره باید عدد باشن ",

    body_request: {
      user_id: "46",
      course_id: 17,
      step_id: 11,
      file: "file",
    },

    body_response: {
      status: "success",

      message: "پروژه با موفقیت آپلود شد",
      data: {
        id: "4",
        studyDeskUser: {
          id: "22",
          projectRequired: true,
          conferenceRequired: false,
          price_paid: 0,
          step_status: "active",
          created_at: "2026-12-02T17:12:15.933Z",
          updated_at: "2026-12-02T17:12:15.933Z",
          deleted_at: null,
        },
        url: "/upload/archives/main robat.zip",
        rating: null,
        created_at: "2026-12-02T19:19:41.671Z",
        updated_at: "2026-12-02T19:19:41.671Z",
      },
    },
  },
  {
    id: "get_project_step_user",
    title: "دریافت پروژه های یک قدم",
    description:
      "ببین نظرات ادمین ها داخل فیلد reviewsقرار میگیره و  اسم ادمین ها داخل فیلد nameAdmin قرار میگیره و ببین اگه ادمین ارشد یعنی بالاتر ادمین باشی داخل فیلد nameAdmin بجا اسم شماره گذاشته میشه اگه دقت کرده باشی داخل ارایه reviews ابجکت ها هم پیفام ادمین رو ثبت کرده هم نمره هارو ",
    api_route: "/api/study_desk/steps/projects",
    method: "POST",
    role: "user",

    note: "ببین ایدی کاربر باید رشته باشه و ایدی قدم و دوره باید عدد باشن ",

    body_request: {
      user_id: "46",
      course_id: 17,
      step_id: 11,
    },

    body_response: {
      status: "success",

      message: "پروژه\u200cها با موفقیت دریافت شدند",
      data: [
        {
          id: "1",
          url: "/upload/archives/main robat.zip",
          attachments: [
            {
              id: "4",
              url: "/upload/18734118-3323-4c48-af77-c17d8d3dcc43.webp",
              created_at: "2026-12-03T20:39:58.895Z",
            },
          ],
          reviews: [
            {
              id: "5",
              nameAdmin: "09917891296",
              rating: 1,
              status: "approved",
              adminMessage: "aslf;aslkdjf;asld",
              created_at: "2026-12-03T20:46:14.791Z",
              updated_at: "2026-12-03T20:46:14.791Z",
            },
          ],
          created_at: "2026-12-02T17:40:56.447Z",
          updated_at: "2026-12-02T17:40:56.447Z",
        },
        {
          id: "2",
          url: "/upload/archives/main robat.zip",
          attachments: [],
          reviews: [],
          created_at: "2026-12-02T17:41:05.376Z",
          updated_at: "2026-12-02T17:41:05.376Z",
        },
        {
          id: "3",
          url: "/upload/archives/main robat.zip",
          attachments: [
            {
              id: "3",
              url: "/upload/f904a546-21fd-47fc-a533-8c114f7696fd.webp",
              created_at: "2026-12-03T15:18:16.345Z",
            },
          ],
          reviews: [],
          created_at: "2026-12-02T17:41:14.668Z",
          updated_at: "2026-12-03T15:18:16.000Z",
        },
        {
          id: "4",
          url: "/upload/archives/main robat.zip",
          attachments: [
            {
              id: "1",
              url: "/upload/87cfb4fc-f26c-4801-98e4-fcb33bd45fff.webp",
              created_at: "2026-12-03T14:14:35.194Z",
            },
            {
              id: "2",
              url: "/upload/9f06ed00-07f2-472b-9472-96930573102a.webp",
              created_at: "2026-12-03T15:17:41.719Z",
            },
          ],
          reviews: [],
          created_at: "2026-12-02T19:19:41.671Z",
          updated_at: "2026-12-03T15:17:41.000Z",
        },
      ],
    },
  },
  {
    id: "add_conference_step_user",
    title: "اپلود کردن کنفرانس",
    description: "",
    api_route: "/api/study_desk/upload_conference",
    method: "POST",
    role: "user",

    note: "ببین ایدی کاربر باید رشته باشه و ایدی قدم و دوره باید عدد باشن ",

    body_request: {
      user_id: "46",
      course_id: 17,
      step_id: 11,
      audio: "file",
    },

    body_response: {
      status: "success",

      message: "کنفرانس با موفقیت ثبت شد",
      data: {
        id: "1",
        studyDeskUser: {
          id: "22",
          projectRequired: true,
          conferenceRequired: false,
          price_paid: 0,
          step_status: "active",
          created_at: "2026-12-02T17:12:15.933Z",
          updated_at: "2026-12-02T17:12:15.933Z",
          deleted_at: null,
        },
        url: "/upload/audio/73fc4457-6f5d-4a4f-8b4d-840594d9ccc4.mp3",
        rating: null,
        created_at: "2026-12-02T19:24:16.908Z",
        updated_at: "2026-12-02T19:24:16.908Z",
      },
    },
  },
  {
    id: "get_conference_step_user",
    title: "دریافت کنفرانس های یک قدم",
    description:
      "ببین نظرات ادمین ها داخل فیلد reviewsقرار میگیره و  اسم ادمین ها داخل فیلد nameAdmin قرار میگیره و ببین اگه ادمین ارشد یعنی بالاتر ادمین باشی داخل فیلد nameAdmin بجا اسم شماره گذاشته میشه اگه دقت کرده باشی داخل ارایه reviews ابجکت ها هم پیفام ادمین رو ثبت کرده هم نمره هارو ",
    api_route: "/api/study_desk/steps/conferences",
    method: "POST",
    role: "user",

    note: "ببین ایدی کاربر باید رشته باشه و ایدی قدم و دوره باید عدد باشن ",

    body_request: {
      user_id: "46",
      course_id: 17,
      step_id: 11,
    },

    body_response: {
      message: "کنفرانس\u200cها با موفقیت دریافت شدند",
      data: [
        {
          id: "1",
          url: "/upload/audio/73fc4457-6f5d-4a4f-8b4d-840594d9ccc4.mp3",
          reviews: [
            {
              id: "1",
              nameAdmin: "09917891296",
              rating: 1,
              status: "needs-revision",
              adminMessage: "12",
              created_at: "2026-12-03T21:20:07.489Z",
              updated_at: "2026-12-03T21:20:07.489Z",
            },
          ],
          created_at: "2026-12-02T19:24:16.908Z",
          updated_at: "2026-12-03T14:46:09.000Z",
        },
      ],
    },
  },
  {
    id: "getuserAllNotif",
    title: "دریافت همه نوتیفیکیشن ها",
    description: "",
    api_route: "/api/notification/user/notifications",
    method: "POST",
    role: "user",

    note: "ببین داخل فیلد notifications ارایه از ابجک ها بود یعنی اون نوتیف ها عمومی هستن اما اگه داخل فیلد user ارایه های از ابجکت بود یعنی اون نوتیف های خصوصی هستن که توسط ادمین ارسال شده",

    body_request: {
      user_id: "50",
    },

    body_response: {
      data: {
        notifications: [
          {
            id: 40,
            type: "اطلاعیه جدید",
            audience_type: "all",
            is_read: false,
          },
          {
            id: 40,
            type: "اطلاعیه جدید",
            audience_type: "all",
            is_read: true,
          },
        ],
        user: [
          {
            id: 27,
            type: "اطلاعیه جدید",
            audience_type: "user",
            is_read: false,
          },
          {
            id: 28,
            type: "اطلاعیه جدید",
            audience_type: "user",
            is_read: true,
          },
          {
            id: 29,
            type: "اطلاعیه جدید",
            audience_type: "user",
            is_read: false,
          },
        ],
      },
    },
  },
  {
    id: "getuserAllNotifID",
    title: "دریافت نوتیف با ایدی",
    description: "",
    api_route: "/api/notification/user/notifications/detial",
    method: "POST",
    role: "user",

    note: "ببین اون فیلد id اشاره داره ایدی نوتیف ها و اینکه هر موقعی که هر نوتیف رو کاربر دید بصورت خودکار بازدیدش ثبت میشه فرقی نمیکنه اون نوتیف شخصی باشه یا عمومی همین",

    body_request: {
      user_id: "50",
      id: "12",
    },

    body_response: {
      message: "notification  successfully",
      data: {
        id: 16,
        sender_name: "Admin",
        title: "اطلاعیه جدید",
        content: [
          {
            type: "text",
            value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
          },
          {
            type: "image",
            url: "https://example.com/notification.webp",
            alt: "تصویر اطلاعیه",
          },
          {
            type: "text",
            value: "سلام! یک اطلاعیه جدید در کلیک یونیورسیتی منتشر شده است.",
          },
        ],
        audience_type: "all",
        created_by: "3",
        created_at: "2026-12-06T16:31:19.159Z",
        deleted_at: null,
      },
    },
  },
  {
    id: "getLeaderBoard",
    title: "دریافت دیتای لیدر بورد ها ",
    description:
      "اگه به api نگاه کنی در اخر یه کویری هست به نام type,داخل اون تایپ باید امتیاز های بازه زمانی هفتگی ٬ماهانه ٬ و سالانه رو بزاری و دیتاشو بگیری همونطوری که میبینی من الان میخوام دیتای هفتگی رو ببینم ",
    api_route: "/api/global/leaderboard?type=weekly&page=1",
    method: "GET",
    role: "user",

    note: "امتیاز ها سر موقع ریست میشن نیاز به هیچی نیست و امتیاز های ۷ نفری که امتیاز خیلی داشته باشه نشون داده میشه ",

    body_request: {},

    body_response: {
      success: true,
      data: [
        {
          userId: "54",
          username: "QAMBAR",
          avatar: null,
          displayName: "قمبر",
          score: 2,
        },
        {
          userId: "53",
          username: "Abolfazle010",
          avatar: null,
          displayName: "ابوالفضل",
          score: 1,
        },
      ],
    },
  },
  {
    id: "getAllusertop",
    title: "دریافت کابران برتر بر حسب لول",
    description: "فقط ۱۰ نفر اولی که بیشترین لول رو داشته باشه نشون داده میشن ",
    api_route: "/api/global/top_user?page=1&limit=20",
    method: "GET",
    role: "user",

    note: "",

    body_request: {},

    body_response: {
      success: true,
      message: "Top user",
      data: [
        {
          userId: "53",
          username: "Abolfazle010",
          displayName: "ابوالفضل",
          avatar: null,
          level: 6,
        },
        {
          userId: "54",
          username: "QAMBAR",
          displayName: "قمبر",
          avatar: null,
          level: 2,
        },
        {
          userId: "47",
          username: "aiii1212",
          displayName: "po333",
          avatar: null,
          level: 1,
        },
        {
          userId: "50",
          username: "Abolfazle22",
          displayName: "ابوالفضل یعقوبی",
          avatar: null,
          level: 1,
        },
        {
          userId: "51",
          username: "Abolfazle12",
          displayName: "aliali",
          avatar: null,
          level: 1,
        },
        {
          userId: "52",
          username: "azi0001002",
          displayName: "ابوالفضل یعقوبی",
          avatar: null,
          level: 1,
        },
      ],
    },
  },
  {
    id: "byStep",
    title: "خرید استپ ",
    description:
      "ببین step_blancs اشاره به مقدار استپی که خریداری کرده دانش اموزش داره  و payment_blance اشاره به مبلغی که پرداخت کرده داره ",
    api_route: "/api/transaction/create",
    method: "POST",
    role: "user",

    note: "اگه غلط املایی در en دارم به بزرگیت چشم پوشی کن ",

    body_request: {
      user_id: "166",
      type: "green",
      step_blancs: "12",
      payment_blance: "120000",
      transaction_image: "عکس تراکنش کاربر با هر فرمتی",
    },

    body_response: {
      message: "Transaction created successfully",
    },
  },
  {
    id: "getAlltransaction",
    title: "دریافت تراکنش ها ",
    description: "",
    api_route: "/api/transaction/get_all_transaction/:userId",
    method: "GET",
    role: "user",

    note: "",

    body_request: {},

    body_response: {
      message: "Transactions fetched successfully",
      data: [
        {
          id: "5",
          type: "green",
          step_blancs: 1,
          payment_blance: "125000.00",
          status_transactin: "approved",
          message_admin: "ali",
          images: [
            {
              id: "5",
              image_url:
                "/upload/transactions/5f2bb720-616b-4987-a38d-9c92dc26fdb4.webp",
              created_at: "2026-12-19T07:59:21.047Z",
            },
          ],
          created_at: "2026-12-19T07:59:21.043Z",
          updated_at: "2026-12-19T15:18:14.000Z",
        },
        {
          id: "6",
          type: "green",
          step_blancs: 12,
          payment_blance: "125000.00",
          status_transactin: "approved",
          message_admin: null,
          images: [
            {
              id: "6",
              image_url:
                "/upload/transactions/75bbeacb-1c00-40b8-87e6-d62bcf4296a5.jpeg",
              created_at: "2026-12-19T08:09:47.618Z",
            },
          ],
          created_at: "2026-12-19T08:09:47.611Z",
          updated_at: "2026-12-19T15:18:55.000Z",
        },
        {
          id: "13",
          type: "green",
          step_blancs: 12,
          payment_blance: "2131313.00",
          status_transactin: "pending",
          message_admin: null,
          images: [
            {
              id: "7",
              image_url:
                "/upload/transactions/0de9adea-a253-46d5-8e87-14bb62c98a02.webp",
              created_at: "2026-12-20T05:19:55.802Z",
            },
          ],
          created_at: "2026-12-20T05:19:55.758Z",
          updated_at: "2026-12-20T05:19:55.758Z",
        },
        {
          id: "10",
          type: "purple",
          step_blancs: 12,
          payment_blance: "0.00",
          status_transactin: "approved",
          message_admin: "2323",
          images: [],
          created_at: "2026-12-20T03:20:41.312Z",
          updated_at: "2026-12-20T03:20:41.312Z",
        },
        {
          id: "11",
          type: "purple",
          step_blancs: 12,
          payment_blance: "0.00",
          status_transactin: "approved",
          message_admin: "2323",
          images: [],
          created_at: "2026-12-20T03:28:38.175Z",
          updated_at: "2026-12-20T03:28:38.175Z",
        },
        {
          id: "12",
          type: "purple",
          step_blancs: 12,
          payment_blance: "0.00",
          status_transactin: "approved",
          message_admin: "2323",
          images: [],
          created_at: "2026-12-20T03:29:30.123Z",
          updated_at: "2026-12-20T03:29:30.123Z",
        },
      ],
    },
  },
];
