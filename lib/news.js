import sql from 'better-sqlite3'
import { DUMMY_NEWS } from '@/dummy-news';

export function getAllNews() {
  const db = sql('data.db')
  console.log(db)
  const news = db.prepare('SELECT * FROM news').all()
  return news
}

export function getLatestNews() {
  return DUMMY_NEWS.slice(0, 3);
}

export function getAvailableNewsYears() {
  // Reduce loops on an array and uses an accumulator to return a unique value
  // In this case acc = years and news = i, the current item  
  // The value at the end of the reduce function represents the initial value of the accumulator
  // In this case initial value = []
  // Here reduce takes the formated year and if it's not already prensent in the acc, i.e the initially empty array, it adds it to the array.
  // The result is an ordered array of years, where duplicates are filtered out

  return DUMMY_NEWS.reduce((years, news) => {
    const year = new Date(news.date).getFullYear();
    if (!years.includes(year)) {
      years.push(year);
    }
    return years;
  }, []).sort((a, b) => b - a);

  // Alternative with Set
  // const years= [...new Set(DUMMY_NEWS.map((newsItem)=>
  //   new Date(newsItem.getFullYear())
  // )
  // )].sort((a, b) => b - a);
}

export function getAvailableNewsMonths(year) {
  return DUMMY_NEWS.reduce((months, news) => {
    const newsYear = new Date(news.date).getFullYear();

    if (newsYear === +year) { // +year transforms string to number. I'm filtering all articles by input year
      const month = new Date(news.date).getMonth(); // get month returns 0-11, where January=0, December = 11
      if (!months.includes(month)) {
        months.push(month + 1) // pushing month into array after filtering out duplicates and 1 to return 1-12 instead of 0-11;
      }
    }
    return months;
  }, []).sort((a, b) => b - a);
}

export function getNewsForYear(year) {
  return DUMMY_NEWS.filter(
    (news) => new Date(news.date).getFullYear() === +year
  );
}

export function getNewsForYearAndMonth(year, month) {
  return DUMMY_NEWS.filter((news) => {
    const newsYear = new Date(news.date).getFullYear();
    const newsMonth = new Date(news.date).getMonth() + 1;
    return newsYear === +year && newsMonth === +month;
  });
}
