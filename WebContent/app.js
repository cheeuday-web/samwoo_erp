Ext.application({
  extend: 'iPlusERP.Application',

  name: 'iPlusERP',

  requires: ['Ext.*', 'iPlusERP.*'],

  controllers: ['Root'],

  stores: ['Config'],

  launch: function () {
    var me = this;

    const loginFlagUser = window.sessionStorage.getItem('loginFlagUser');

    if (loginFlagUser) {
      var ConfigStore = Ext.getStore('Config');

      // ConfigStore.proxy.url = Ext.manifest.api_url + "/com/login/jvLogin02";
      // ConfigStore.proxy.actionMethods.read = "POST";
      // ConfigStore.proxy.extraParams = {
      //     id: window.sessionStorage.getItem('loginFlagUser'),
      //     password: window.sessionStorage.getItem('loginFlagPassWord'),
      //     userSe: 'erp'
      // };
      ConfigStore.load({
        url: Ext.manifest.api_url + '/com/login/jvLogin01',
        params: {
          USERID: window.sessionStorage.getItem('loginFlagUser'),
          USERPASS: btoa(gSuperKey),
        },
        callback: function (records, operation, success) {
          if (success) {
            if (ConfigStore.getCount() == 0) {
              window.location.replace('login');
              return;
            }

            Config = ConfigStore.getAt(0);

            gSysId = Config.get('SYS_ID').trim();
            gUserId = Config.get('USER_ID').trim();
            gUserPw = Config.get('USER_PW_FLAG').trim();
            gUserPwChangeFlag = Config.get('CHAGEPW_FLAG').trim();
            gBaseName = Config.get('CHARGE_NAME').trim();
            gBaseEnName = Config.get('CHARGE_EN_NAME').trim();
            gDeptCode = Config.get('DEPARTMENT_CODE').trim();
            gDeptName = Config.get('DEPARTMENT_NAME').trim();
            gDeptHeadFlag = Config.get('DEPARTMENT_HEAD').trim();
            gLevelCode = Config.get('GROUP_CODE').trim();
            gLevelName = Config.get('CODE_NAME_FULL').trim();
            gPlantCode = Config.get('PLANT_CODE').trim();
            gPlantName = Config.get('PLANT_NAME').trim();
            gHandPhoneNo = Config.get('MOBILE_NO').trim();
            gFactoryCode = Config.get('FACTORY_CODE').trim();
            gUserMail = Config.get('E_MAIL').trim();
            gUserMailPw = Config.get('EMAIL_PW').trim();
            gVdSn = Config.get('VD_SN').trim();
            gVdCd = Config.get('VD_CD').trim();
            gPhoneNo = Config.get('PHONE_NO').trim();
            gFaxNo = Config.get('FAX_NO').trim();
            gUsrCls = Config.get('USR_CLS').trim();
            gMolCls = Config.get('MOL_CLS').trim();
            gCompCd = Config.get('COMP_CD');
            gOrgCd = Config.get('ORG_CD');
            gDeliveryMailFlag = Config.get('DELIVERY_MAIL_FLAG');

            gUserImage = Config.get('USER_IMAGE');

            gCostCd = Config.get('COST_CENTER')
              ? Config.get('COST_CENTER')
              : '';
            gCostNm = Config.get('COST_CENTER_NAME')
              ? Config.get('COST_CENTER_NAME')
              : '';

            gAnnualInfo = Config.get('ANNUAL_CNT_TEXT')
              ? Config.get('ANNUAL_CNT_TEXT')
              : '';

            // 서버 날짜를 로컬 시간으로 파싱 (2026-01-16 13:11:53.657 형식)
            if (Config.get('NEW_DATE')) {
              var dateStr = Config.get('NEW_DATE').toString();
              var datePart = dateStr.split(' ')[0]; // 날짜 부분만 추출
              var parts = datePart.split('-');
              gServerDate = new Date(
                parseInt(parts[0]),
                parseInt(parts[1]) - 1,
                parseInt(parts[2])
              );
            } else {
              gServerDate = null;
            }

            var itemRoot;
            var itemApi;
            if (records[0].get('FAV_CNT') > 0) {
              gMocode = 'ROOT';
              itemRoot = {
                id: gMocode,
                text:
                  window.localStorage.getItem('lang') == 'ko_KR'
                    ? '즐겨찾기'
                    : 'Favorites',
                expanded: true,
              };

              itemApi = {
                create:
                  Ext.manifest.api_url +
                  '/com/common/window/jvFrmSY102_Window_IUD2',
                read:
                  Ext.manifest.api_url +
                  '/com/navigation/tree2?USERID=' +
                  gUserId +
                  '&MOCODE=' +
                  gMocode +
                  '&FACTORY_CODE=' +
                  gFactoryCode +
                  '&LANG_CD=' +
                  window.localStorage.getItem('lang'),
                update:
                  Ext.manifest.api_url +
                  '/com/common/window/jvFrmSY102_Window_IUD2',
                destroy:
                  Ext.manifest.api_url +
                  '/com/common/window/jvFrmSY102_Window_IUD2',
              };
            } else {
              gMocode = 'W0000';
              itemRoot = {
                id: gMocode,
                text:
                  window.localStorage.getItem('lang') == 'ko_KR'
                    ? '그룹웨어'
                    : 'Groupware',
                expanded: true,
              };

              itemApi = {
                create:
                  Ext.manifest.api_url +
                  '/com/common/window/jvFrmSY102_Window_IUD',
                read:
                  Ext.manifest.api_url +
                  '/com/navigation/tree?USERID=' +
                  gUserId +
                  '&MOCODE=' +
                  gMocode +
                  '&LANG_CD=' +
                  window.localStorage.getItem('lang'),
                update:
                  Ext.manifest.api_url +
                  '/com/common/window/jvFrmSY102_Window_IUD',
                destroy:
                  Ext.manifest.api_url +
                  '/com/common/window/jvFrmSY102_Window_IUD',
              };
            }

            gTree = Ext.create('Ext.data.TreeStore', {
              autoLoad: false,
              autoSync: false,
              root: itemRoot,
              proxy: {
                type: 'ajax',
                api: itemApi,
                reader: {
                  type: 'json',
                  rootProperty: 'data',
                },
                writer: {
                  type: 'json',
                  writeAllFields: true,
                  encode: true,
                  rootProperty: 'data',
                },
              },
            });

            isSuperUser(); // 슈퍼유저 가져오기
            isAbsolutSuperUser(); // 앱솔루트슈퍼유저 가져오기
            //				        uLloadMaskSet(); // ajax loadmask 설정

            userID = Config.get('USER_ID');
            //				userPW = Config.get('USER_PW');

            window.sessionStorage.setItem('loginFlagUser', userID);

            var locale = window.localStorage.getItem('lang');
            locale = locale ? locale.substring(0, 2) : 'ko';
            var localeFile = Ext.util.Format.format(
              './resources/js/locale/ext-locale-{0}.js',
              locale
            );

            // froala 에디터 언어 설정
            if (locale != 'en') {
              if (locale == 'zh') {
                locale = 'zh_cn';
              }
              var localeFroala = Ext.util.Format.format(
                'https://cdnjs.cloudflare.com/ajax/libs/froala-editor/4.0.5/js/languages/{0}.min.js',
                locale
              );
              Ext.Loader.loadScript({ url: localeFroala });
            }

            Ext.Loader.loadScript({
              url: localeFile,
              onLoad: function (opt) {
                Ext.create({ xtype: 'MainView' });
              },
              onError: function () {
                Ext.create({ xtype: 'MainView' });
              },
            });

            window.open('iPlusERPSAMWOO://' + gUserId + '/Y0000', '_self'); // 메신저

            me.destroyLoader();
          }
        },
      });
      return;
    }

    const hostName = window.location.hostname;
    if (hostName == 'srm.bluebirdcorp.com') {
      // SRM
      window.location.replace('splogin');
    } else if (hostName == 'bgss.bluebirdcorp.com') {
      // BGSS
      window.location.replace('aslogin');
    } else {
      window.location.replace('login');
    }
  },

  destroyLoader: function () {
    var top = Ext.get('loadingSplashTop'),
      wrapper = Ext.fly('loadingSplash');

    top.on('transitionend', wrapper.destroy, wrapper, { single: true });

    wrapper.addCls('app-loaded');
  },
});
