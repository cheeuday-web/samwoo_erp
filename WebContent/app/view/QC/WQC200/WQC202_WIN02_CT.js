Ext.define('iPlusERP.view.QC.WQC200.WQC202_WIN02_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WQC202_WIN02_CT',

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 뿌려줄 곳
  pParam1: false, // 파라미터1
  pParam2: false, // 파라미터2
  pParam3: false, // 파라미터2
  pParam4: false, // 파라미터2

  init: function () {
    this.control({
      WQC202_WIN02: {},
      'WQC202_WIN02 grid': {
        drop: this.onDrop,
      },
      'WQC202_WIN02 filefield': {
        afterrender: this.uploadAfterrender,
        change: this.uploadChange,
      },
      'WQC202_WIN02 #onBtnDelete': {
        click: this.onBtnDelete,
      },
    });
  },

  onView: function () {
    var me = this;

    var store = this.getViewModel().getStore('store_01');
    //      FACTORY_CODE, ORDER_NO, ORDER_HISTNO, ORDER_SEQNO, MODULE_REG_SEQ, PROD_RESULT_SEQ, INSPECT_REG_SEQ, INSPECT_CODE
    store.load({
      params: {
        FACTORY_CODE: me.pParam1.get('FACTORY_CODE'),
        ORDER_NO: me.pParam1.get('ORDER_NO'),
        ORDER_HISTNO: me.pParam1.get('ORDER_HISTNO'),
        ORDER_SEQNO: me.pParam1.get('ORDER_SEQNO'),
        MODULE_REG_SEQ: me.pParam1.get('MODULE_REG_SEQ'),
        PROD_RESULT_SEQ: me.pParam1.get('PROD_RESULT_SEQ'),
        INSPECT_REG_SEQ: me.pParam1.get('INSPECT_REG_SEQ'),
        INSPECT_CODE: me.pParam1.get('INSPECT_CODE'),
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  uploadAfterrender: function (fileObj) {
    fileObj.fileInputEl.set({ multiple: 'multiple' });
  },

  uploadChange: function (field, e, value) {
    var me = this;

    var grid = me.getView().down('grid');
    var store = grid.getStore();

    var isThare = false;

    this.duringFileSelect = true;

    var upload = field.fileInputEl.dom,
      files = upload.files;
    fileType = '';

    if (files) {
      // if ((store.getCount() + files.length) > 4) {
      // 	Ext.Msg.alert('알림', '4개 이상 등록할 수 없습니다.');
      // 	return;
      // }

      for (var i = 0; i < files.length; i++) {
        fileType = getFileType(files[i].name).toLowerCase();

        if (
          fileType != 'jpg' &&
          fileType != 'jpeg' &&
          fileType != 'png' &&
          fileType != 'gif' &&
          fileType != 'bmp'
        ) {
          Ext.Msg.alert(
            '알림',
            '이미지 파일만 등록할 수 있습니다. <br>ex)jpg, jpeg, png, gif, bmp'
          );
          field.fileInputEl.dom.value = '';
          field.inputEl.dom.value = '';
          return;
        }
      }

      for (var i = 0; i < files.length; i++) {
        me.resizeAndUpload(files[i]);
      }

      Ext.defer(function () {
        showToast('알림', '이미지를 저장 하였습니다.');
        field.fileInputEl.dom.value = '';
        field.inputEl.dom.value = '';
        me.onView();
      }, 1000);
    }

    field.fileInputEl = field.button.fileInputEl;

    delete this.duringFileSelect;
  },

  resizeAndUpload: function (file) {
    var me = this;

    var reader = new FileReader();
    reader.onloadend = function (e) {
      var res = e.target.result.split(',');

      var tempImg = new Image();
      tempImg.src = reader.result;

      tempImg.onload = function () {
        (max_size = 1280),
          // 최대 기준을 1280으로 잡음.
          (width = tempImg.width),
          (height = tempImg.height);

        if (width > height) {
          // 가로가 길 경우
          if (width > max_size) {
            height *= max_size / width;
            width = max_size;
          }
        } else {
          // 세로가 길 경우
          if (height > max_size) {
            width *= max_size / height;
            height = max_size;
          }
        }

        var canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(this, 0, 0, width, height);
        var dataURL = canvas.toDataURL('image/jpeg');

        Ext.Ajax.request({
          url:
            Ext.manifest.api_url +
            '/com/QC/WQC200/jvWQC202_WIN01_GET_IMAGE_SEQ',
          params: {
            FACTORY_CODE: me.pParam1.get('FACTORY_CODE'),
            ORDER_NO: me.pParam1.get('ORDER_NO'),
            ORDER_HISTNO: me.pParam1.get('ORDER_HISTNO'),
            ORDER_SEQNO: me.pParam1.get('ORDER_SEQNO'),
            MODULE_REG_SEQ: me.pParam1.get('MODULE_REG_SEQ'),
            PROD_RESULT_SEQ: me.pParam1.get('PROD_RESULT_SEQ'),
            INSPECT_REG_SEQ: me.pParam1.get('INSPECT_REG_SEQ'),
            INSPECT_CODE: me.pParam1.get('INSPECT_CODE'),
          },
          async: false,
          success: function (response) {
            var obj = JSON.parse(response.responseText);

            var record = {
              FACTORY_CODE: me.pParam1.get('FACTORY_CODE'),
              ORDER_NO: me.pParam1.get('ORDER_NO'),
              ORDER_HISTNO: me.pParam1.get('ORDER_HISTNO'),
              ORDER_SEQNO: me.pParam1.get('ORDER_SEQNO'),
              MODULE_REG_SEQ: me.pParam1.get('MODULE_REG_SEQ'),
              PROD_RESULT_SEQ: me.pParam1.get('PROD_RESULT_SEQ'),
              INSPECT_REG_SEQ: me.pParam1.get('INSPECT_REG_SEQ'),
              INSPECT_CODE: me.pParam1.get('INSPECT_CODE'),
              DOCU_SEQ: Number(obj[0].IMAGE_SEQ),
              IMAGE_NAME: dataURL.split(',')[1],
              EMPLOYEE_NO: gUserId,
              IUD: 'IU',
            };

            Ext.Ajax.request({
              url: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_WIN02_IUD',
              method: 'POST',
              async: false,
              params: {
                data: Ext.util.JSON.encode(record),
              },
              success: function (response) {},
              failure: function () {
                Ext.Msg.alert(
                  '알림',
                  '이미지를 등록하는데 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
                );
                field.fileInputEl.dom.value = '';
                field.inputEl.dom.value = '';
                return;
              },
            });
          },
          failure: function () {
            Ext.Msg.alert(
              '알림',
              '이미지 순번을 가져오는데 실패하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
            );
            field.fileInputEl.dom.value = '';
            field.inputEl.dom.value = '';
            return;
          },
        });
      };
    };
    reader.onerror = function (e) {
      alert('지원하지 않는 브라우져입니다.');
      field.fileInputEl.dom.value = '';
      field.inputEl.dom.value = '';
      return;
    };
    reader.readAsDataURL(file);
  },

  onBtnDelete: function (btn) {
    var me = this;

    var isThare = false;

    var grid = btn.up('grid');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    store.each(function (record) {
      if (record.get('DELETE')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
      return;
    }

    Ext.MessageBox.show({
      title: '알림',
      msg: '선택하신 이미지를 삭제하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          store.each(function (record) {
            if (record.get('DELETE')) {
              record.set('EMPLOYEE_NO', gUserId);
              record.set('IUD', 'D');
              store.remove(record);
            }
          });

          store.sync({
            success: function () {
              showToast('알림', '삭제 하였습니다.');
            },
            callback: function () {
              me.onView();
            },
          });
        }
      },
    });
  },

  onDrop: function (node, data, overModel, dropPosition) {
    var me = this;

    var grid = data.view;
    var store = grid.getStore();

    store.each(function (record, index) {
      record.set('VIEW_SEQ', index + 1);
      record.set('EMPLOYEE_NO', gUserId);
      record.set('IUD', 'IU');
    });

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
      },
      callback: function () {},
    });
  },

  onrendererPictuerColumn: function (value, meta, rec) {
    var me = this;

    var FACTORY_CODE = me.pParam1.get('FACTORY_CODE');
    var ORDER_NO = me.pParam1.get('ORDER_NO');
    var ORDER_HISTNO = me.pParam1.get('ORDER_HISTNO');
    var ORDER_SEQNO = me.pParam1.get('ORDER_SEQNO');
    var MODULE_REG_SEQ = me.pParam1.get('MODULE_REG_SEQ');
    var PROD_RESULT_SEQ = me.pParam1.get('PROD_RESULT_SEQ');
    var INSPECT_REG_SEQ = me.pParam1.get('INSPECT_REG_SEQ');
    var INSPECT_CODE = me.pParam1.get('INSPECT_CODE');

    var imgCode =
      FACTORY_CODE +
      '-' +
      ORDER_NO +
      '-' +
      ORDER_HISTNO +
      '-' +
      ORDER_SEQNO +
      '-' +
      MODULE_REG_SEQ +
      '-' +
      PROD_RESULT_SEQ +
      '-' +
      INSPECT_REG_SEQ +
      '-' +
      INSPECT_CODE +
      '_' +
      value;
    var inspectErrorUrl =
      Ext.manifest.imageUrl + 'inspectErrorImage/' + imgCode;

    return (
      '<img class="" src="' +
      inspectErrorUrl +
      '?' +
      new Date().getTime() +
      '"  width="150" style="cursor:pointer;" onError=this.src="resources/images/default_item_image1.png" />'
    );
  },
});
