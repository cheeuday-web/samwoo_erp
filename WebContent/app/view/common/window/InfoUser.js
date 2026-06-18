Ext.define('iPlusERP.view.common.window.InfoUser', {
  extend: 'Ext.window.Window',
  xtype: 'InfoUser',
  title: replaceLocale('사용자 정보'),

  layout: 'fit',

  bodyPadding: 5,

  items: [
    {
      xtype: 'form',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'fieldset',
          title: replaceLocale('기본정보'),
          flex: 1,
          items: [
            {
              xtype: 'textfield',
              name: 'USR_ID',
              fieldLabel: replaceLocale('사용자아이디'),
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
              listeners: {
                render: function (field) {
                  field.setValue(gUserId);
                },
              },
            },
            {
              xtype: 'textfield',
              name: 'USR_NM',
              fieldLabel: replaceLocale('사용자명'),
              labelSeparator: '',
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              allowBlank: false,
              listeners: {
                render: function (field) {
                  field.setValue(gBaseName);
                },
              },
            },
            {
              xtype: 'textfield',
              name: 'USR_EN_NM',
              fieldLabel: replaceLocale('사용자영문명'),
              labelSeparator: '',
              listeners: {
                render: function (field) {
                  field.setValue(gBaseEnName);
                },
              },
            },
            {
              xtype: 'textfield',
              name: 'USR_PW',
              fieldLabel: replaceLocale('비밀번호'),
              labelSeparator: '',
              inputType: 'password',
              minLength: 10,
              // maxLength: 20,
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              allowBlank: false,
              validator: function (value) {
                var check =
                  /^(?=.*[a-zA-Z])(?=.*[!@#$%^~*+=-])(?=.*[0-9]).{10,20}$/;
                return check.test(value)
                  ? true
                  : '영문, 숫자, 특수문자를 조합한 최소 10자리를 입력하세요.';
              },
              // listeners: {
              //     render: function (field) {
              //         field.setValue(gUserPw);
              //     }
              // }
            },
          ],
        },
        {
          xtype: 'fieldset',
          title: replaceLocale('부가정보'),
          flex: 1,
          items: [
            {
              xtype: 'textfield',
              name: 'EMAIL',
              fieldLabel: replaceLocale('이메일'),
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              vtype: 'email',
              allowBlank: false,
              listeners: {
                render: function (field) {
                  field.setValue(gUserMail);
                },
              },
            },
            {
              xtype: 'textfield',
              name: 'PHONE_NO',
              fieldLabel: replaceLocale('전화번호'),
              labelSeparator: '',
              listeners: {
                render: function (field) {
                  field.setValue(gPhoneNo);
                },
              },
            },
            {
              xtype: 'textfield',
              name: 'MOBILE_NO',
              fieldLabel: replaceLocale('휴대폰번호'),
              labelSeparator: '',
              listeners: {
                render: function (field) {
                  field.setValue(gHandPhoneNo);
                },
              },
            },
            {
              xtype: 'textfield',
              name: 'FAX_NO',
              fieldLabel: replaceLocale('팩스번호'),
              labelSeparator: '',
              listeners: {
                render: function (field) {
                  field.setValue(gFaxNo);
                },
              },
            },
            {
              xtype: 'checkboxfield',
              name: 'USE_FLAG',
              checked: true,
              hidden: true,
            },
            {
              xtype: 'checkboxfield',
              name: 'DELIVERY_MAIL_FLAG',
              hidden: true,
              listeners: {
                render: function (field) {
                  field.setValue(gDeliveryMailFlag);
                },
              },
            },
          ],
        },
        {
          xtype: 'fieldset',
          title: replaceLocale('알림설정'),
          items: [
            {
              xtype: 'checkboxfield',
              name: 'APPROVAL_ALARM_FLAG',
              fieldLabel: replaceLocale('결재알림'),
              labelSeparator: '',
              inputValue: 'Y',
              uncheckedValue: 'N',
            },
            {
              xtype: 'checkboxfield',
              name: 'REFERENCE_ALARM_FLAG',
              fieldLabel: replaceLocale('참조자알림'),
              labelSeparator: '',
              inputValue: 'Y',
              uncheckedValue: 'N',
            },
            {
              xtype: 'checkboxfield',
              name: 'SHARE_SCHEDULE_ALARM_FLAG',
              fieldLabel: replaceLocale('공유일정알림'),
              labelSeparator: '',
              inputValue: 'Y',
              uncheckedValue: 'N',
            },
          ],
          listeners: {
            render: function (fieldset) {
              const form = fieldset.up('form').getForm();

              Ext.Ajax.request({
                url:
                  Ext.manifest.api_url +
                  '/com/common/window/jvStoreFunction_LOAD_INFOUSER',
                params: {
                  EMPLOYEE_NO: gUserId,
                },
                success: function (response) {
                  var obj = response.responseText
                    ? Ext.JSON.decode(response.responseText)
                    : response.result;
                  if (!obj.success || obj.success == 'false') {
                    Ext.MessageBox.show({
                      title: replaceLocale('에러'),
                      msg: obj.message,
                      icon: Ext.MessageBox.ERROR,
                      buttons: Ext.Msg.OK,
                    });
                    return;
                  }
                  form.setValues({
                    APPROVAL_ALARM_FLAG: obj.data.APPROVAL_ALARM_FLAG,
                    REFERENCE_ALARM_FLAG: obj.data.REFERENCE_ALARM_FLAG,
                    SHARE_SCHEDULE_ALARM_FLAG:
                      obj.data.SHARE_SCHEDULE_ALARM_FLAG,
                  });
                },
                failure: function (response, request) {
                  Ext.Msg.alert(
                    replaceLocale('알림'),
                    replaceLocale(
                      '사용자 정보를 불러오는 중에 문제가 발생했습니다.',
                    ) +
                      '<br>' +
                      replaceLocale(
                        '계속 문제가 발생할 경우 관리자에게 문의하세요.',
                      ),
                  );
                  return;
                },
              });
            },
          },
        },
      ],
    },
  ],
  bbar: {
    ui: 'footer',
    items: [
      {
        xtype: 'button',
        text: replaceLocale('비밀번호 변경'),
        ui: 'btnCls_other2',
        listeners: {
          click: function (btn) {
            const window = btn.up('window');
            const form = window.down('form').getForm();

            if (form.isValid()) {
              form.submit({
                url:
                  Ext.manifest.api_url +
                  '/com/common/window/jvStoreFunction_SAVE_INFOUSER',
                params: {
                  OPMAN_CODE: gUserId,
                  IUD: 'IU',
                },
                waitMsg: replaceLocale('사용자 정보 저장중...'),
                success: function (fp, response) {
                  var obj = response.response.responseText
                    ? Ext.JSON.decode(response.response.responseText)
                    : response.result;
                  if (!obj.success || obj.success == 'false') {
                    Ext.MessageBox.show({
                      title: replaceLocale('에러'),
                      msg: obj.message,
                      icon: Ext.MessageBox.ERROR,
                      buttons: Ext.Msg.OK,
                    });
                    return;
                  }

                  showToast(
                    replaceLocale('알림'),
                    replaceLocale('저장 하였습니다.'),
                  );

                  gBaseName = form.findField('USR_NM').value;
                  gBaseEnName = form.findField('USR_EN_NM').value;
                  gUserPw = form.findField('USR_PW').value;
                  gUserMail = form.findField('EMAIL').value;
                  gPhoneNo = form.findField('PHONE_NO').value;
                  gHandPhoneNo = form.findField('MOBILE_NO').value;
                  gFaxNo = form.findField('FAX_NO').value;

                  window.close();
                },
                failure: function (response, request) {
                  Ext.Msg.alert(
                    replaceLocale('알림'),
                    replaceLocale(
                      '사용자 정보를 저장하는 중에 문제가 발생했습니다.',
                    ) +
                      '<br>' +
                      replaceLocale(
                        '계속 문제가 발생할 경우 관리자에게 문의하세요.',
                      ),
                  );
                  return;
                },
              });
            }
          },
        },
      },
      '->',
      {
        xtype: 'button',
        text: replaceLocale('저장'),
        listeners: {
          click: function (btn) {
            const window = btn.up('window');
            const form = window.down('form').getForm();

            if (form.isValid()) {
              form.submit({
                url:
                  Ext.manifest.api_url +
                  '/com/common/window/jvStoreFunction_SAVE_INFOUSER',
                params: {
                  CONFIRM_VO: Ext.encode(form.getRecord()), // 메인기안
                  OPMAN_CODE: gUserId,
                  IUD: 'IU',
                },
                waitMsg: replaceLocale('사용자 정보 저장중...'),
                success: function (fp, response) {
                  var obj = response.response.responseText
                    ? Ext.JSON.decode(response.response.responseText)
                    : response.result;
                  if (!obj.success || obj.success == 'false') {
                    Ext.MessageBox.show({
                      title: replaceLocale('에러'),
                      msg: obj.message,
                      icon: Ext.MessageBox.ERROR,
                      buttons: Ext.Msg.OK,
                    });
                    return;
                  }

                  showToast(
                    replaceLocale('알림'),
                    replaceLocale('저장 하였습니다.'),
                  );

                  gBaseName = form.findField('USR_NM').value;
                  gBaseEnName = form.findField('USR_EN_NM').value;
                  gUserPw = form.findField('USR_PW').value;
                  gUserMail = form.findField('EMAIL').value;
                  gPhoneNo = form.findField('PHONE_NO').value;
                  gHandPhoneNo = form.findField('MOBILE_NO').value;
                  gFaxNo = form.findField('FAX_NO').value;

                  window.close();
                },
                failure: function (response, request) {
                  Ext.Msg.alert(
                    replaceLocale('알림'),
                    replaceLocale(
                      '사용자 정보를 저장하는 중에 문제가 발생했습니다.',
                    ) +
                      '<br>' +
                      replaceLocale(
                        '계속 문제가 발생할 경우 관리자에게 문의하세요.',
                      ),
                  );
                  return;
                },
              });
            }
          },
        },
      },
      {
        xtype: 'button',
        itemId: 'onClose',
        text: replaceLocale('닫기'),
        ui: 'btnCls_other5',
        listeners: {
          click: function (btn) {
            btn.up('window').close();
          },
        },
      },
    ],
  },
});
