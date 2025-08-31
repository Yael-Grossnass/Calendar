
export enum EventTypes {
  BDay = 'יום הולדת',
  Anniversary = 'יום נישואין',
  Yahrzeit = 'יארצייט',
}

const Families: [string] = ['Grossnass'];
export type FamilyName = typeof Families[number];

export interface EventData {
  day: HebrewDay;
  month: Months;
  title: string;
  family: FamilyName;
  eventType: EventTypes;
}

export enum Months {
  Tishrei = 'תשרי',
  Cheshvan = 'חשוון',
  Kislev = 'כסלו',
  Tevet = 'טבת',
  Shevat = 'שבט',
  Adar = 'אדר',
  Nissan = 'ניסן',
  Iyar = 'אייר',
  Sivan = 'סיוון',
  Tammuz = 'תמוז',
  Av = 'אב',
  Elul = 'אלול'
}

export enum HebrewDay {
  one = 'א',
  two = 'ב',
  three = 'ג',
  four = 'ד',
  five = 'ה',
  six = 'ו',
  seven = 'ז',
  eight = 'ח',
  nine = 'ט',
  ten = 'י',
  eleven = 'יא',
  twelve = 'יב',
  thirteen = 'יג',
  fourteen = 'יד',
  fifteen = 'טו',
  sixteen = 'טז',
  seventeen = 'יז',
  eighteen = 'יח',
  nineteen = 'יט',
  twenty = 'כ',
  twentyOne = 'כא',
  twentyTwo = 'כב',
  twentyThree = 'כג',
  twentyFour = 'כד',
  twentyFive = 'כה',
  twentySix = 'כו',
  twentySeven = 'כז',
  twentyEight = 'כח',
  twentyNine = 'כט',
  thirty = 'ל'
}

  
  export const events: EventData[] = [
  {
    day: HebrewDay.twelve,
    month: Months.Cheshvan,
    title: 'דניאל חיים',
    family: Families[0],
    eventType: EventTypes.BDay,
  }
  ];
