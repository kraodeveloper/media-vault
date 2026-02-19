package main

import (
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

type Movie struct {
	ID          string   `json:"id"`
	Title       string   `json:"title"`
	Year        int      `json:"year"`
	Rating      float64  `json:"rating"`
	Duration    string   `json:"duration"`
	Tags        []string `json:"tags"`
	Poster      string   `json:"poster"`
	Backdrop    string   `json:"backdrop"`
	Description string   `json:"description"`
	Director    string   `json:"director"`
}

type Photo struct {
	ID          string   `json:"id"`
	Title       string   `json:"title"`
	URL         string   `json:"url"`
	Thumb       string   `json:"thumb"`
	Width       int      `json:"width"`
	Height      int      `json:"height"`
	Tags        []string `json:"tags"`
	Location    string   `json:"location"`
	TakenAt     string   `json:"takenAt"`
	Description string   `json:"description"`
}

type FeaturedItem struct {
	Type        string   `json:"type"`
	ID          string   `json:"id"`
	Title       string   `json:"title"`
	Subtitle    string   `json:"subtitle"`
	Backdrop    string   `json:"backdrop"`
	Tags        []string `json:"tags"`
	Description string   `json:"description"`
}

var movies = []Movie{
	{
		ID: "m1", Title: "星际穿越", Year: 2014, Rating: 9.3, Duration: "2h 49m",
		Tags: []string{"科幻", "冒险", "剧情"},
		Poster:   "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
		Backdrop: "https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
		Description: "一组探险家利用虫洞穿越宇宙，挑战人类旅行的极限，踏上一段穿越星际的史诗旅程。",
		Director: "克里斯托弗·诺兰",
	},
	{
		ID: "m2", Title: "银翼杀手 2049", Year: 2017, Rating: 8.0, Duration: "2h 44m",
		Tags: []string{"科幻", "惊悚", "剧情"},
		Poster:   "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
		Backdrop: "https://image.tmdb.org/t/p/original/ilRyazdMJwN3HJMZ3ZKnm9vNoth.jpg",
		Description: "一名新一代的银翼杀手在发现一个埋藏多年的秘密后，踏上了寻找旧金山瑞克·德卡德的旅程。",
		Director: "丹尼斯·维伦纽瓦",
	},
	{
		ID: "m3", Title: "敦刻尔克", Year: 2017, Rating: 8.4, Duration: "1h 46m",
		Tags: []string{"战争", "历史", "剧情"},
		Poster:   "https://image.tmdb.org/t/p/w500/ebSnODDg9lbsMIaWg2uAbjn7TO5.jpg",
		Backdrop: "https://image.tmdb.org/t/p/original/fudEG1VUWuOqleXv6NwCExK0VLy.jpg",
		Description: "二战期间，盟军士兵被困敦刻尔克海滩，在陆地、海洋和空中展开了英勇的撤退行动。",
		Director: "克里斯托弗·诺兰",
	},
	{
		ID: "m4", Title: "降临", Year: 2016, Rating: 7.9, Duration: "1h 56m",
		Tags: []string{"科幻", "剧情", "悬疑"},
		Poster:   "https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
		Backdrop: "https://image.tmdb.org/t/p/original/kj3AycJSMB0XTFhTlDs1vZkSRFn.jpg",
		Description: "当神秘的外星飞船降落地球，一位语言学家加入了精英调查小组，试图破解外星人的语言密码。",
		Director: "丹尼斯·维伦纽瓦",
	},
	{
		ID: "m5", Title: "沙丘", Year: 2021, Rating: 8.0, Duration: "2h 35m",
		Tags: []string{"科幻", "冒险", "剧情"},
		Poster:   "https://image.tmdb.org/t/p/w500/d5NXSklpcvwN3Y1feILfMVCxrEB.jpg",
		Backdrop: "https://image.tmdb.org/t/p/original/eeiiiwj2lqQqyMDRHFHA7J3BVuJ.jpg",
		Description: "天才少年保罗·厄崔迪来到宇宙中最危险的星球，踏上了一段关乎帝国未来、命运与爱情的旅程。",
		Director: "丹尼斯·维伦纽瓦",
	},
	{
		ID: "m6", Title: "黑客帝国", Year: 1999, Rating: 8.7, Duration: "2h 16m",
		Tags: []string{"科幻", "动作"},
		Poster:   "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
		Backdrop: "https://image.tmdb.org/t/p/original/ncEsesgOJDNrTUED89hYbA117oe.jpg",
		Description: "一位程序员发现了一个令人震惊的真相：他所生活的世界是一个被机器控制的虚拟现实程序。",
		Director: "沃卓斯基姐妹",
	},
	{
		ID: "m7", Title: "寄生虫", Year: 2019, Rating: 8.5, Duration: "2h 12m",
		Tags: []string{"剧情", "悬疑", "惊悚"},
		Poster:   "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
		Backdrop: "https://image.tmdb.org/t/p/original/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
		Description: "贫穷的基泽一家设法渗入富裕的朴社长家，两个阶层之间的对立冲突逐渐走向悲剧。",
		Director: "奉俊昊",
	},
	{
		ID: "m8", Title: "1917", Year: 2019, Rating: 8.3, Duration: "1h 59m",
		Tags: []string{"战争", "剧情", "历史"},
		Poster:   "https://image.tmdb.org/t/p/w500/iZf0KyrE25z1sage4SYFLCCrMi9.jpg",
		Backdrop: "https://image.tmdb.org/t/p/original/vfczXnfYby5SnkZsJx6cFdFRpFT.jpg",
		Description: "一战期间，两名英国士兵执行一项几乎不可能完成的任务：穿越敌占区送达紧急命令。",
		Director: "萨姆·门德斯",
	},
	{
		ID: "m9", Title: "利刃出鞘", Year: 2019, Rating: 7.9, Duration: "2h 10m",
		Tags: []string{"悬疑", "喜剧", "犯罪"},
		Poster:   "https://image.tmdb.org/t/p/w500/pThyQovXQrws2Q1RHvHnCESNMsW.jpg",
		Backdrop: "https://image.tmdb.org/t/p/original/mEMMnXl5GDSGn2QRAAEP2OyewrS.jpg",
		Description: "著名侦探小说家在家中离奇死亡，一位神秘侦探与一众家庭成员展开了一场智慧博弈。",
		Director: "莱恩·约翰逊",
	},
	{
		ID: "m10", Title: "异形：罗穆路斯", Year: 2024, Rating: 7.3, Duration: "1h 59m",
		Tags: []string{"科幻", "恐怖", "动作"},
		Poster:   "https://image.tmdb.org/t/p/w500/b33nnKl1GSFbao4l3fZDDqsMx0F.jpg",
		Backdrop: "https://image.tmdb.org/t/p/original/9SSEUrSqhljBMzRe4aBTh17rUaC.jpg",
		Description: "一群年轻的太空殖民者在废弃的空间站中遭遇了最令人恐惧的外星生命体。",
		Director: "费德·阿尔瓦雷斯",
	},
}

var photos = []Photo{
	{
		ID: "p1", Title: "日落山脉", URL: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200", Thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
		Width: 1200, Height: 800, Tags: []string{"风景", "自然", "山脉"}, Location: "瑞士阿尔卑斯山", TakenAt: "2024-08-15", Description: "夕阳余晖中的阿尔卑斯山脉，金色的光芒洒在雪峰之上。",
	},
	{
		ID: "p2", Title: "城市霓虹", URL: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200", Thumb: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400",
		Width: 1200, Height: 1600, Tags: []string{"城市", "夜景", "建筑"}, Location: "纽约", TakenAt: "2024-11-03", Description: "繁华都市的夜晚，万家灯火与霓虹交织成一幅绚丽的画卷。",
	},
	{
		ID: "p3", Title: "静谧森林", URL: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200", Thumb: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400",
		Width: 1200, Height: 900, Tags: []string{"自然", "森林", "光影"}, Location: "美国俄勒冈州", TakenAt: "2024-06-20", Description: "阳光穿透林间，斑驳的光影在青苔覆盖的地面上轻舞。",
	},
	{
		ID: "p4", Title: "海浪拍岸", URL: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200", Thumb: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400",
		Width: 1200, Height: 800, Tags: []string{"海洋", "自然", "风景"}, Location: "冰岛", TakenAt: "2024-09-10", Description: "北大西洋的波涛汹涌拍打着冰岛的黑色玄武岩海岸。",
	},
	{
		ID: "p5", Title: "沙漠星空", URL: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200", Thumb: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400",
		Width: 1200, Height: 1800, Tags: []string{"星空", "自然", "沙漠"}, Location: "摩洛哥撒哈拉", TakenAt: "2024-03-22", Description: "远离城市灯光的撒哈拉沙漠，银河横跨整个夜空。",
	},
	{
		ID: "p6", Title: "古镇晨雾", URL: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200", Thumb: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400",
		Width: 1200, Height: 900, Tags: []string{"建筑", "雾", "人文"}, Location: "英国科茨沃尔德", TakenAt: "2024-04-08", Description: "清晨薄雾笼罩的英国乡村古镇，石砌小屋在迷蒙中若隐若现。",
	},
	{
		ID: "p7", Title: "极光奇观", URL: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200", Thumb: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400",
		Width: 1200, Height: 800, Tags: []string{"极光", "自然", "夜景"}, Location: "挪威特罗姆瑟", TakenAt: "2024-01-15", Description: "绿色的极光在挪威北极圈上空翩翩起舞，如梦似幻。",
	},
	{
		ID: "p8", Title: "雨中京都", URL: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200", Thumb: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400",
		Width: 1200, Height: 1600, Tags: []string{"人文", "雨天", "日本"}, Location: "日本京都", TakenAt: "2024-06-05", Description: "梅雨季节的京都祇园，石板路在细雨中泛着清冷的光泽。",
	},
	{
		ID: "p9", Title: "花海盛开", URL: "https://images.unsplash.com/photo-1490750967868-88df5691cc46?w=1200", Thumb: "https://images.unsplash.com/photo-1490750967868-88df5691cc46?w=400",
		Width: 1200, Height: 800, Tags: []string{"花卉", "自然", "春天"}, Location: "荷兰库肯霍夫", TakenAt: "2024-04-20", Description: "春日的库肯霍夫公园，百万朵郁金香将大地染成了彩色的海洋。",
	},
	{
		ID: "p10", Title: "峡湾倒影", URL: "https://images.unsplash.com/photo-1520769669658-f07657f5a307?w=1200", Thumb: "https://images.unsplash.com/photo-1520769669658-f07657f5a307?w=400",
		Width: 1200, Height: 900, Tags: []string{"风景", "倒影", "峡湾"}, Location: "新西兰米尔福德峡湾", TakenAt: "2024-02-28", Description: "新西兰南岛峡湾，天空与山峰完美地倒映在宁静的湖面上。",
	},
	{
		ID: "p11", Title: "蓝洞深邃", URL: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200", Thumb: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400",
		Width: 1200, Height: 1500, Tags: []string{"水下", "海洋", "探险"}, Location: "巴哈马大蓝洞", TakenAt: "2024-07-12", Description: "潜入巴哈马大蓝洞，深邃的蓝色通向地球深处的神秘世界。",
	},
	{
		ID: "p12", Title: "草原牧歌", URL: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200", Thumb: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400",
		Width: 1200, Height: 800, Tags: []string{"草原", "自然", "动物"}, Location: "肯尼亚马赛马拉", TakenAt: "2024-08-30", Description: "非洲草原上的日出，大迁徙的角马群在金色的晨光中奔腾向前。",
	},
}

func main() {
	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"*"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	api := r.Group("/api")
	{
		api.GET("/movies", func(c *gin.Context) {
			tag := c.Query("tag")
			search := c.Query("search")

			result := movies
			if tag != "" {
				var filtered []Movie
				for _, m := range movies {
					for _, t := range m.Tags {
						if t == tag {
							filtered = append(filtered, m)
							break
						}
					}
				}
				result = filtered
			}
			if search != "" {
				var filtered []Movie
				for _, m := range result {
					if strings.Contains(strings.ToLower(m.Title), strings.ToLower(search)) {
						filtered = append(filtered, m)
					}
				}
				result = filtered
			}
			c.JSON(http.StatusOK, gin.H{"data": result, "total": len(result)})
		})

		api.GET("/photos", func(c *gin.Context) {
			tag := c.Query("tag")
			search := c.Query("search")

			result := photos
			if tag != "" {
				var filtered []Photo
				for _, p := range photos {
					for _, t := range p.Tags {
						if t == tag {
							filtered = append(filtered, p)
							break
						}
					}
				}
				result = filtered
			}
			if search != "" {
				var filtered []Photo
				for _, p := range result {
					if strings.Contains(strings.ToLower(p.Title), strings.ToLower(search)) {
						filtered = append(filtered, p)
					}
				}
				result = filtered
			}
			c.JSON(http.StatusOK, gin.H{"data": result, "total": len(result)})
		})

		api.GET("/featured", func(c *gin.Context) {
			idx := rand.Intn(len(movies))
			m := movies[idx]
			featured := FeaturedItem{
				Type:        "movie",
				ID:          m.ID,
				Title:       m.Title,
				Subtitle:    fmt.Sprintf("%s · %d", m.Director, m.Year),
				Backdrop:    m.Backdrop,
				Tags:        m.Tags,
				Description: m.Description,
			}
			c.JSON(http.StatusOK, gin.H{"data": featured})
		})

		api.GET("/stats", func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{
				"movies": len(movies),
				"photos": len(photos),
				"total":  len(movies) + len(photos),
			})
		})
	}

	r.Run(":7878")
}
