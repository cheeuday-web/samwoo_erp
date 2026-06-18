Ext.define('iPlusERP.store.common.window.CalendarCustomForm', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.CalendarCustomForm',

  stores: {
    // 스토어 데이터 형태
    cboStore_Gubun: {
      data: [
        { id: '01', title: '개인일정', color: '#F44336' },
        { id: '02', title: '전사일정', color: '#3F51B5' },
        { id: '03', title: '공유일정', color: '#4CAF50' },
        { id: '04', title: '시스템일정', color: '#FF9800', disabled: true },
      ],
    },
    cboStore_Time: {
      data: [
        { CODE_ID: '0800', CODE_NAME: '08:00' },
        { CODE_ID: '0830', CODE_NAME: '08:30' },
        { CODE_ID: '0900', CODE_NAME: '09:00' },
        { CODE_ID: '0930', CODE_NAME: '09:30' },
        { CODE_ID: '1000', CODE_NAME: '10:00' },
        { CODE_ID: '1030', CODE_NAME: '10:30' },
        { CODE_ID: '1100', CODE_NAME: '11:00' },
        { CODE_ID: '1130', CODE_NAME: '11:30' },
        { CODE_ID: '1200', CODE_NAME: '12:00' },
        { CODE_ID: '1230', CODE_NAME: '12:30' },
        { CODE_ID: '1300', CODE_NAME: '13:00' },
        { CODE_ID: '1330', CODE_NAME: '13:30' },
        { CODE_ID: '1400', CODE_NAME: '14:00' },
        { CODE_ID: '1430', CODE_NAME: '14:30' },
        { CODE_ID: '1500', CODE_NAME: '15:00' },
        { CODE_ID: '1530', CODE_NAME: '15:30' },
        { CODE_ID: '1600', CODE_NAME: '16:00' },
        { CODE_ID: '1630', CODE_NAME: '16:30' },
        { CODE_ID: '1700', CODE_NAME: '17:00' },
        { CODE_ID: '1730', CODE_NAME: '17:30' },
        { CODE_ID: '1800', CODE_NAME: '18:00' },
        { CODE_ID: '1830', CODE_NAME: '18:30' },
        { CODE_ID: '1900', CODE_NAME: '19:00' },
        { CODE_ID: '1930', CODE_NAME: '19:30' },
        { CODE_ID: '2000', CODE_NAME: '20:00' },
        //        		{CODE_ID: '2030', CODE_NAME: '20:30'},
        //        		{CODE_ID: '2100', CODE_NAME: '21:00'},
        //        		{CODE_ID: '2130', CODE_NAME: '21:30'},
        //        		{CODE_ID: '2200', CODE_NAME: '22:00'},
        //        		{CODE_ID: '2230', CODE_NAME: '22:30'},
        //        		{CODE_ID: '2300', CODE_NAME: '23:00'},
        //        		{CODE_ID: '2330', CODE_NAME: '23:30'},
        //        		{CODE_ID: '2400', CODE_NAME: '24:00'}
      ],
    },

    // 일정관리 > 공유일정 관련 내용 조회
    storeCalenderShare: {
      autoLoad: false,
      fields: [
        { name: 'DEPARTMENT_NAME', type: 'string' }, // 부서명
        { name: 'BASE_NAME', type: 'string' }, // 성명
        //{ name: 'SHARE_VIEW_GUBUN',  type: 'string' }, // 공유 구분
        { name: 'BIGO', type: 'string' }, // 비고
        { name: 'DELETE', type: 'bool' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_CalendarShare_IUD',
          read:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_CalendarShare_LIST',
          update:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_CalendarShare_IUD',
          destroy:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_CalendarShare_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'TCO741_03VO',
        },
      },
    },
  },
});
