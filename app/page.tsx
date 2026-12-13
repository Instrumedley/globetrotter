import {google} from 'googleapis';
import {parseRows} from '../lib/trips';
import sample from '../data/sample.json';
import Timeline from './timeline';
export const dynamic='force-dynamic';
export default async function Page(){
 let rows:unknown[][]=sample; let source='Spreadsheet snapshot';
 if(process.env.GOOGLE_SHEET_ID){
  try {const auth=new google.auth.JWT({email:process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,key:process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g,'\n'),scopes:['https://www.googleapis.com/auth/spreadsheets.readonly']});
  const result=await google.sheets({version:'v4',auth}).spreadsheets.values.get({spreadsheetId:process.env.GOOGLE_SHEET_ID,range:`'${(process.env.GOOGLE_SHEET_TAB||'Sheet1').replace(/'/g,"''")}'`}); rows=result.data.values??[]; source='Live Google Sheet';}
  catch {source='Offline snapshot · live sync failed';}
 }
 return <Timeline years={parseRows(rows)} source={source}/>;
}
