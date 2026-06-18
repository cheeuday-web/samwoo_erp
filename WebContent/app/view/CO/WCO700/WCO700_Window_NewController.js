Ext.define('iPlusERP.controller.CO.WCO700.WCO700_Window_NewController', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO700_Window_New',

  pRecord: '', //부모레코드
  cRecord: '', //자식레코드
  rDocuCode: '',
  rGubun: '02',
  NAMES: '',
  SIZES: '',
  TYPES: '',

  init: function () {
    this.control({
      'WCO700_Window_New': {
        show: this.onShow,
      },
      '#onReg': {
        click: this.onReg,
        render: function (btn) {
          btn.setDisabled(false);
        },
      },
      '#onClose': {
        click: this.onClose,
        render: function (btn) {
          btn.setDisabled(false);
        },
      },
    });
  },

  /*저장버튼*/
  onReg: function () {
    var me = this;

    var form = me.getView().down('#form_Main').getForm();
    if (form.isValid()) {
      me.ftpSubmit();
    }

    //		var DOCU_CODE = Ext.getCmp('fieldValueFrmBP107_01_Window_01').getValue();
    //		if (DOCU_CODE == '') {
    //			 me.onReg_New();
    //		} else {
    //			me.onReg_Modify(DOCU_CODE);
    //		}
  },

  /*저장*/
  ftpSubmit: function () {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    var store = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO700/jvWCO700_TCO403H_MAX',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    store.load({
      callback: function (records, operation, success) {
        var rec = store.getAt(0);

        var DOCU_CODE = rec.get('DOCU_CODE');
        me.getView().down('#tfDocuCode').setValue(DOCU_CODE);

        var form = me.getView().down('#form_Main').getForm();

        form.submit({
          url: Ext.manifest.api_url + '/com/etc/jvFileUpload4?DOCU_CODE=' + DOCU_CODE + '&GUBUN_CODE=02',
          waitMsg: replaceLocale('파일 업로드중..'),
          success: function (fp, response) {

            var obj = response.response.responseText ? Ext.JSON.decode(response.response.responseText) : response.result;
            if (!obj.success || obj.success == 'false') {
              me.getView().getEl().unmask();
              Ext.MessageBox.show({
                title: replaceLocale('에러'),
                msg: obj.message,
                icon: Ext.MessageBox.ERROR,
                buttons: Ext.Msg.OK
              });
              return;
            }

            me.onTCO403H_Insert(DOCU_CODE);
          },
          failure: function (res, req) {
            me.getView().getEl().unmask();
            Ext.Msg.alert(replaceLocale('알림'), replaceLocale('파일 업로드에 실패하였습니다.') + '<br><br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
          },
        });
      },
    });
  },

  onTCO403H_Insert: function (pDocuCode) {
    var me = this;

    var myObj = {
      MATERIAL_CODE: me.getView().down('#tfChildCode').getValue(),
      DOCU_CODE: pDocuCode,
      DOCU_NAME: me.getView().down('#tfDocuName').getValue(),
      FILE_CODE: pDocuCode,
      FILE_EXT: me.TYPES[0].toLowerCase(),
      FILE_SIZE: me.SIZES[0],
      CATA_GBN_CODE: me.getView().down('#cboCataGbn').getValue(),
      BIGO: me.getView().down('#tfBigo').getValue(),
      FOLDER_CODE: '',
      DELETE_FLAG: '0',
      OPMAN_CODE: gUserId,
      DOCU_GBN: me.getView().down('#cbFileGbn').getValue(),
      IUD: 'I',
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/CO/WCO700/jvWCO700_POPUP_IU',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (response) {

        me.getView().getEl().unmask();

        var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
        if (obj && obj.success == 'false') {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK
          });
          return;
        }

        showToast('알림', '저장 하였습니다.');
      },
      failure: function (response, request) {
        me.getView().getEl().unmask();
        Ext.Msg.alert(replaceLocale('알림'), replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') + '<br><br>' + replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'));
      },
    });
  },

  /*닫기버튼*/
  onClose: function () {
    var me = this;

    Ext.getCmp('WCO700_Window_New').close();
  },

  /*초기화면설정*/
  onShow: function () {
    var me = this;

    /*기본정보*/
    me.getView().down('#tfParentCode').setValue(me.pRecord.get('MATERIAL_CODE'));
    me.getView().down('#tfParentName').setValue(me.pRecord.get('MATERIAL_NAME'));
    me.getView().down('#tfParentSpec').setValue(me.pRecord.get('MATERIAL_SPEC'));
    me.getView().down('#tfParentMaterialFlag').setValue(me.pRecord.get('ACDFNM'));

    /*구성품정보*/
    me.getView().down('#tfChildCode').setValue(me.cRecord.get('CHILD_CODE'));
    me.getView().down('#tfChildName').setValue(me.cRecord.get('MATERIAL_NAME'));
    me.getView().down('#tfChildSpec').setValue(me.cRecord.get('MATERIAL_SPEC'));
    me.getView().down('#tfChildMaterialFlag').setValue(me.cRecord.get('BOM_FLAG_NAME'));

    /*신규파일등록*/
    me.getView().down('#tfDocuName').setValue(me.pRecord.get('MATERIAL_NAME'));
    me.getView().down('#tfDocuCode').setValue('');
  },

  onView: function () {
    var me = this;

    me.uploadAfterrender();
    me.onClose();
  },

  uploadAfterrender: function (field) {
    var me = this;

    Ext.getCmp('tfUploadFile').fileInputEl.dom.value = '';
    Ext.getCmp('tfUploadFile').inputEl.dom.value = '';
  },

  uploadChange: function (btn, e, value) {
    var me = this;

    this.duringFileSelect = true;

    //		upload = Ext.getCmp('tfUploadFile').fileInputEl.dom,
    (upload = me.getView().down('#tfUploadFile').fileInputEl.dom), (files = upload.files);

    me.NAMES = [];
    me.SIZES = [];
    me.TYPES = [];
    value = '';

    if (files) {
      for (var i = 0; i < files.length; i++) {
        me.NAMES.push(files[i].name);
        me.SIZES.push(files[i].size);
        me.TYPES.push(getFileType(files[i].name));
        value = me.NAMES.join(',');
      }
    }

    Ext.getCmp('tfUploadFile').fileInputEl = Ext.getCmp('tfUploadFile').button.fileInputEl;
    Ext.getCmp('tfUploadFile').inputEl.dom.value = value;

    delete this.duringFileSelect;
  }
});
