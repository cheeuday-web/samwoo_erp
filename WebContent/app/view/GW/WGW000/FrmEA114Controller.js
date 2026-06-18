/***************************************************************************
 * 프로그램명 : 그룹웨어 > 결재문서 현황 > 지출 결의서 현황
 * 파  일  명 : FrmEA114Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.17
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 지출 결의서 현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.GW.W0000.FrmEA114Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.FrmEA114',

  rSelectRecord: false,
  rClickField: false,
  jumpFlag: false,
  jumpGbn: false,

  rModifyAuthFlag: false,

  init: function () {
    this.control({
      FrmEA114: {
        boxready: 'onBoxReady',
      },
      'FrmEA114 button': {
        click: this.onBtn_Click,
      },
      'FrmEA114 textfield': {
        keyup: this.onKeyDown,
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        hide: this.onMenu_Hide, // 메뉴 닫힐 때 처리
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
    });
  },

  onBoxReady: function () {
    var me = this;
  },

  // 조회 버튼 클릭시
  onView: function () {
    var me = this;

    var SKIP = me.getView().down('#cbf_Skip').getValue(); // 선택사항 > 전표 미작성
    if (SKIP) {
      SKIP = '1';
    } else {
      SKIP = '0';
    }

    var GBN_CODE1 = me.getView().down('#tag_Factory').getValue().toString(); // 선택사항 > 사업장
    if (GBN_CODE1 == '') {
      GBN_CODE1 = '';
    }
    var GBN_CODE2 = me
      .getView()
      .down('#tag_Authorization')
      .getValue()
      .toString(); // 선택사항 > 결재상태
    if (GBN_CODE2 == '') {
      GBN_CODE2 = '';
    }
    var GBN_CODE3 = me.getView().down('#tag_Gubun').getValue().toString(); // 선택사항 > 구분
    if (GBN_CODE3 == '') {
      GBN_CODE3 = '';
    }

    var grid = me.getView().down('#gridFrmEA114_01');
    //var groupingFeature = grid.getView().features[0];
    var store = me.getViewModel().getStore('storeFrmEA114_01');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        EMPLOYEE_NO: gUserId,
        REG_EMP: me.getView().down('#tf_RegEmp').getValue(),
        DATE1: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        DATE2: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        EMP_NAME: me.getView().down('#tf_EmpName').getValue(),
        REG_DEPT: me.getView().down('#tf_RegDept').getValue(),
        EA_EXE_ID: me.getView().down('#tf_EaExeID').getValue(),
        DEPT_NAME: me.getView().down('#tf_DeptName').getValue(),
        AMT: Ext.util.Format.number(
          me.getView().down('#tf_Amt').getValue(),
          '0,000',
        ),
        CUSTOMER_NAME: me.getView().down('#tf_CustomerName').getValue(),
        BIGO: me.getView().down('#tf_Bigo').getValue(),
        TITLE: me.getView().down('#tf_Title').getValue(),
        CNT: me.getView().down('#tf_Cnt').getValue(),
        PROJECT: me.getView().down('#tf_Project').getValue(),
        SKIP: SKIP,
        GBN_CODE1: GBN_CODE1,
        GBN_CODE2: GBN_CODE2,
        GBN_CODE3: GBN_CODE3,
        ACT_CODE: me.getView().down('#tf_ActCode').getValue(),
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          const record = store.getAt(0);
          if (record.get('EDITABLE_FLAG') == '1') {
            me.rModifyAuthFlag = true;
          }

          // var tAMOUNT = 0;
          // store.each(function(record, index) {
          // 	tAMOUNT = tAMOUNT + Number(record.get('AMOUNT'));
          // 	if (record.get('GUBUN_CODE').trim() == '2') { // 차변
          // 		record.set('AMOUNT', Number(record.get('AMOUNT')));
          // 		record.set('AMOUNT2', 0);
          // 	} else if (record.get('GUBUN_CODE').trim() == '3') { // 대변
          // 		record.set('AMOUNT2', Number(record.get('AMOUNT')));
          // 		record.set('AMOUNT', 0);
          // 	} else if (record.get('GUBUN_CODE').trim() == '0' || record.get('GUBUN_CODE').trim() == '1') {
          // 		record.set('AMOUNT', Number(record.get('AMOUNT')));
          // 		record.set('AMOUNT2', Number(record.get('AMOUNT')));
          // 	}
          // 	record.commit();
          // });
        }
      },
    });
  },

  // 사업부별 표준원가에서 넘어온경우 조회
  onView2: function (plantCode, ptnYear, actCode) {
    var me = this;

    me.jumpFlag = true;
    me.jumpGbn = actCode;

    var year = ptnYear.substring(0, 4);
    var month = ptnYear.substring(4, 6);

    // Date 객체 (화면용)
    var firstDateObj = new Date(year, month - 1, 1);
    var lastDateObj = new Date(year, month, 0);

    // 서버 전송용 문자열 (yyyymmdd)
    var firstDateStr = Ext.Date.format(firstDateObj, 'Ymd');
    var lastDateStr = Ext.Date.format(lastDateObj, 'Ymd');

    var SKIP = me.getView().down('#cbf_Skip').getValue(); // 선택사항 > 전표 미작성
    if (SKIP) {
      SKIP = '1';
    } else {
      SKIP = '0';
    }

    var GBN_CODE2 = me
      .getView()
      .down('#tag_Authorization')
      .getValue()
      .toString(); // 선택사항 > 결재상태
    if (GBN_CODE2 === '') {
      GBN_CODE2 = '';
    }
    var GBN_CODE3 = me.getView().down('#tag_Gubun').getValue().toString(); // 선택사항 > 구분
    if (GBN_CODE3 === '') {
      GBN_CODE3 = '';
    }

    var grid = me.getView().down('#gridFrmEA114_01');
    //var groupingFeature = grid.getView().features[0];
    var store = me.getViewModel().getStore('storeFrmEA114_01');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        EMPLOYEE_NO: gUserId,
        REG_EMP: me.getView().down('#tf_RegEmp').getValue(),
        DATE1: firstDateStr,
        DATE2: lastDateStr,
        EMP_NAME: me.getView().down('#tf_EmpName').getValue(),
        REG_DEPT: me.getView().down('#tf_RegDept').getValue(),
        EA_EXE_ID: me.getView().down('#tf_EaExeID').getValue(),
        DEPT_NAME: me.getView().down('#tf_DeptName').getValue(),
        AMT: Ext.util.Format.number(
          me.getView().down('#tf_Amt').getValue(),
          '0,000',
        ),
        CUSTOMER_NAME: me.getView().down('#tf_CustomerName').getValue(),
        BIGO: me.getView().down('#tf_Bigo').getValue(),
        TITLE: me.getView().down('#tf_Title').getValue(),
        CNT: me.getView().down('#tf_Cnt').getValue(),
        PROJECT: me.getView().down('#tf_Project').getValue(),
        SKIP: SKIP,
        GBN_CODE1: plantCode,
        GBN_CODE2: GBN_CODE2,
        GBN_CODE3: GBN_CODE3,
        ACT_CODE: actCode,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }

          var tAMOUNT = 0;
          // store.each(function(record, index) {
          // 	tAMOUNT = tAMOUNT + Number(record.get('AMOUNT'));
          // 	if (record.get('GUBUN_CODE').trim() == '2') { // 차변
          // 		record.set('AMOUNT', Number(record.get('AMOUNT')));
          // 		record.set('AMOUNT2', 0);
          // 	} else if (record.get('GUBUN_CODE').trim() == '3') { // 대변
          // 		record.set('AMOUNT2', Number(record.get('AMOUNT')));
          // 		record.set('AMOUNT', 0);
          // 	} else if (record.get('GUBUN_CODE').trim() == '0' || record.get('GUBUN_CODE').trim() == '1') {
          // 		record.set('AMOUNT', Number(record.get('AMOUNT')));
          // 		record.set('AMOUNT2', Number(record.get('AMOUNT')));
          // 	}
          // 	record.commit();
          // });
        }
      },
    });

    me.getView().down('#tf_ActCode').setValue(actCode);
    me.getView().down('#df_Search01_FromDate').setValue(firstDateObj);
    me.getView().down('#df_Search01_ToDate').setValue(lastDateObj);
    me.getView().down('#tag_Factory').setValue(plantCode);

    var fs = me.getView().down('#fs_DetailSearch');
    if (fs) {
      fs.setHidden(true);
    }
  },

  // 지출결의 상세보기 (1)
  onDetailView: function () {
    var me = this;

    var grid = me.getView().down('#gridFrmEA11_01');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    if (store.getCount() == 0) {
      Ext.Msg.alert('알림', '지출결의 내역이 없습니다.');
      return;
    }

    if (!sm) {
      Ext.Msg.alert('알림', '지출결의를 선택하세요.');
      return;
    }

    me.onMoveView(sm, 'FrmEA104', '지출결의서 작성');
  },

  // 지출결의 상세보기 (2)
  onMoveView: function (record, tId, tTitle) {
    var me = this;

    const win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA104Window');
    win.show();
    win.getController().onSet_EA_EXE_ID2(record);

    // var tree = Ext.ComponentQuery.query('Tree')[0];
    // var store = tree.getStore();

    // var node = store.findRecord('id', 'W0004');	// 업무문서작성으로
    // if (node) {
    // 	node.expand(false, function(aoChildren) {
    // 		tree.getSelectionModel().select(store.findRecord('viewType', 'FrmEA104'));

    // 		iPlusERP.getApplication().getController('Root').onCallTreeDoublClick(store.findRecord('viewType', 'FrmEA104'));

    // 		// TO_DO 추가작업 => "지출결의서 작성" 완성시
    // 		//me.getView('FrmEA104').down('#tf_EA_EXE_ID').setValue(record.get('PAYNO').trim());
    // 		//Ext.getCmp('FrmEA104').fireEvent('onFlyView', record.get('REGEMP').trim());
    //     });
    // }
  },

  // 조건 > 폐기여부 관련
  // onchange: function(field, nValue, oValue) {
  // 	var me = this;

  // 	switch (field.reference) {
  // 		case 'cbfield_01': {
  // 			if (nValue) {
  // 				me.getView().down('tfield_05').setDisabled(false);
  // 				me.getView().down('tfield_06').setDisabled(false);
  // 			} else {
  // 				me.getView().down('tfield_05').setDisabled(true);
  // 				me.getView().down('tfield_06').setDisabled(true);
  // 			}
  // 			break;
  // 		}
  // 		case 'rg_01': {
  // 			if (nValue.rb_01 == '1') {
  // 				me.getView().down('tf_EmpName').setValue(gBaseName);
  // 				me.getView().down('tf_EmpName').setReadOnly(true);
  // 			} else if (nValue.rb_01 == '2') {
  // 				me.getView().down('tf_EmpName').setValue('');
  // 				me.getView().down('tf_EmpName').setReadOnly(false);
  // 			} else if (nValue.rb_01 == '3') {
  // 				me.getView().down('tf_EmpName').setValue('');
  // 				me.getView().down('tf_EmpName').setReadOnly(false);
  // 			}
  // 			break;
  // 		}
  // 	}
  // },

  // 결재상태 관련
  onRendererGbnName: function (value, meta, rec) {
    if (rec.get('STATUS_GBN') == '0') {
      meta.tdStyle = 'background-color:#C0C0C0;color:#fff;';
    } else if (rec.get('STATUS_GBN') == '1') {
      meta.tdStyle = 'background-color:#196EDF;color:#fff;';
    } else if (rec.get('STATUS_GBN') == '2') {
      meta.tdStyle = 'background-color:blue;color:#fff;';
    } else if (rec.get('STATUS_GBN') == '3') {
      meta.tdStyle = 'background-color:red;color:#fff;';
    }
    return value;
  },

  onRenderer_EA_TITLE: function (value, meta, record, rowIndex) {
    var me = this;

    if (record.get('NOT_VIEW_ANSWER_CNT') > 0) {
      value =
        value +
        ' <i class="far fa-comment-dots fa-flip-horizontal"></i> (' +
        record.get('NOT_VIEW_ANSWER_CNT') +
        ')';
    }

    if (record.get('APP_FLAG') == '9') {
      value =
        '<i class="far fa-file-alt fa-lg" style="color: #0e97cd;"></i> ' +
        value;
    } else {
      if (
        record.get('MULDEC_FLAG').trim() == '2' ||
        record.get('MULDEC_FLAG').trim() == '3'
      ) {
        value =
          '<i class="far fa-file-alt fa-lg" style="color: #3ec729;"></i> ' +
          value;
      } else {
        value = '<i class="far fa-file-alt fa-lg"></i> ' + value;
      }
    }

    return value;
  },

  onWidgetAttach: function (plugin, bodyComponent, record) {
    var me = this;

    // nested grid에 source record 저장
    bodyComponent.sourceRecord = record;

    if (!bodyComponent.getStore().isEmptyStore) {
      bodyComponent.getStore().reload();
      return;
    }

    // 권한에 따라 편집 모드 설정
    if (me.rModifyAuthFlag) {
      // nested grid의 cellediting plugin 활성화
      bodyComponent.down('[dataIndex=DELETE]').setHidden(false);
      bodyComponent.down('[dataIndex=COPY]').setHidden(false);
      bodyComponent.down('[dataIndex=COPORATE_CARD_FLAG]').setDisabled(false);

      var saveBtn = bodyComponent.down('#onRegTAT402');
      if (saveBtn) {
        saveBtn.setHidden(false);
      }
    } else {
      // 편집 모드 비활성화
      var editPlugin = bodyComponent.getView().findPlugin('cellediting');
      if (editPlugin) {
        editPlugin.disable();
      }
    }

    var store = Ext.create('Ext.data.Store', {
      fields: [
        { name: 'DELETE', type: 'bool' },
        { name: 'COPORATE_CARD_FLAG', type: 'bool' },
        {
          name: 'USEDATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'AMOUNT', type: 'number' },
        { name: 'CURRENCY_RATE', type: 'number' },
        { name: 'FOR_AMOUNT', type: 'number' },
        { name: 'CURRENCY_CODE', type: 'string' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/GroupWare/W0004/jvFrmEA104_05_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        EA_EXE_ID: record.get('PAYNO'),
        ACT_CODE: me.jumpGbn ? me.jumpGbn : '',
      },
      callback: function (record, op, success) {
        if (success) {
          bodyComponent.setStore(store);
          bodyComponent.setSelection(null);

          me.onCalTAT402(bodyComponent, store);
        }
      },
    });
  },

  onCalTAT402: function (bodyComponent, store) {
    var me = this;

    let calAmt = 0;
    let calAmt2 = 0;
    let calAmtFor = 0;

    store.each(function (record) {
      if (!record.get('DELETE')) {
        calAmt += record.get('AMOUNT');
        calAmtFor += record.get('FOR_AMOUNT');

        if (!record.get('COPORATE_CARD_FLAG')) {
          calAmt2 += record.get('AMOUNT');
        }
      }
    });

    bodyComponent.down('#txt_TOTAL_AMT').setValue(calAmt);
    bodyComponent.down('#txt_TOTAL_FOR_AMT').setValue(calAmtFor);
    bodyComponent.down('#txt_TOTAL_AMT_COPORATE').setValue(calAmt2);
  },

  onRegNestedGrid: function (btn) {
    var me = this;

    var nestedGrid = btn.up('gridpanel');
    var store = nestedGrid.getStore();

    // 그리드 유효성 체크!
    if (!me.onCheckTAT402(store)) {
      return;
    }

    me.onCalTAT402(nestedGrid, store); // 저장하기전에 지출요구액 재계산;

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url:
              Ext.manifest.api_url + '/com/GroupWare/W0004/jvFrmEA104_05_IUD',
            params: {
              TAT401VO: Ext.encode(me.onItemsTAT401(nestedGrid)), // 메인 지출
              TAT402VO: Ext.encode(me.onItemsTAT402(store)), // 지출결의내역
            },
            success: function (response) {
              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                me.getView().getEl().unmask();
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }

              showToast(TITLE_INFO, MESSAGE_REG);
              store.reload();
            },
            callback: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onItemsTAT401: function (grid) {
    var me = this;

    var record = {
      FACTORY_CODE: gFactoryCode,
      EA_EXE_ID: grid.sourceRecord.get('EA_EXE_ID'),
      PAYAMT: grid.down('#txt_TOTAL_AMT').getValue(),
      OPMAN_CODE: gUserId,
      IUD: 'U',
    };

    return record;
  },

  onItemsTAT402: function (store) {
    var me = this;

    let items = [];

    store.each(function (record, idx) {
      const cpRecord = record.copy(null);

      cpRecord.data.USEDATE = Ext.util.Format.date(
        cpRecord.get('USEDATE'),
        'Ymd',
      );

      cpRecord.set('FACTORY_CODE', gFactoryCode);
      cpRecord.set(
        'PAYSEQ',
        cpRecord.get('PAYSEQ') ? cpRecord.get('PAYSEQ') : '',
      );
      cpRecord.set('SEQNO', idx + 1);
      cpRecord.set('OPMAN_CODE', gUserId);
      cpRecord.set('IUD', cpRecord.get('DELETE') ? 'D' : 'IU');

      items.push(cpRecord.data);
    });

    return items;
  },

  onCheckTAT402: function (store) {
    var me = this;

    let isThere = true;

    if (store.getCount() == 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('지출결의하단 상세내역을 작성하세요.'),
      );
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (!record.get('USEDATE')) {
        onCellEditFocusAlert(i, 'USEDATE', grid);
        return;
      }

      if (!record.get('ACT_NAME')) {
        onCellEditFocusAlert(i, 'ACT_NAME', grid);
        return;
      }

      if (!record.get('AMOUNT')) {
        onCellEditFocusAlert(i, 'AMOUNT', grid);
        return;
      }

      if (!record.get('USE_EMP_NAME')) {
        onCellEditFocusAlert(i, 'USE_EMP_NAME', grid);
        return;
      }

      if (!record.get('USE_DEPT_NAME')) {
        onCellEditFocusAlert(i, 'USE_DEPT_NAME', grid);
        return;
      }

      if (!record.get('PLANT_CODE')) {
        onCellEditFocusAlert(i, 'PLANT_CODE', grid);
        return;
      }
    }

    return isThere;
  },

  /**
   * nested gridpanel의 rowwidget 닫기
   */
  onCloseNestedGrid: function (btn) {
    var nestedGrid = btn.up('gridpanel');
    var parentGrid = nestedGrid.up('gridpanel');
    var plugin = parentGrid.findPlugin('rowwidget');

    if (plugin) {
      try {
        // onWidgetAttach에서 저장한 sourceRecord 사용
        var sourceRecord = nestedGrid.sourceRecord;
        if (sourceRecord && plugin.toggleRow) {
          // rowIdx와 record 둘 다 전달
          var rowIdx = parentGrid.store.indexOf(sourceRecord);
          if (rowIdx !== -1) {
            plugin.toggleRow(rowIdx, sourceRecord);
          }
        }
      } catch (e) {
        console.log('닫기 에러:', e);
      }
    }
  },

  onRenderer_CURRENCY_CODE: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('cboStore_CURRENCY');
    if (value) {
      var findRecord = store.findRecord(
        'CODE_ID',
        value,
        0,
        false,
        false,
        true,
      );
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  onRenderer_PLANT_CODE: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('cboStore_PLANT');
    if (value) {
      var findRecord = store.findRecord(
        'CODE_ID',
        value,
        0,
        false,
        false,
        true,
      );
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  // 팝업창 조회
  onViewApp: function (view, rowIndex, colIndex, item, e, record, row) {
    var me = this;

    me.rSelectRecord = record;

    view.setSelection(record);

    let win;
    try {
      if (me.rSelectRecord.get('EABUS_NO') == '001') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA101Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '008') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA108Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '004') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA104Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '031') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA131Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '005') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA105Window');
      }

      // win.on('close', function () {
      //   me.onView();
      // });

      win.show();

      win.getController().onSet_EA_EXE_ID2(record);
    } catch (e) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('서비스 준비중..'),
      );
    }
  },

  // 상세조건 버튼 관련
  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 발행일 적용
        break;
      }
      case 'btn_Search': {
        me.onView_SearchField(btn); // 검색어로 조회
        break;
      }
      case 'btn_SearchReset': {
        me.onReset_SearchField(btn); // 검색어 초기화
        break;
      }
      case 'btn_OptionApply': {
        me.onView_OptionField(btn); // 선택사항 적용
        break;
      }
      case 'btn_OptionReset': {
        me.onReset_OptionField(btn); // 선택사항 초기화
        break;
      }
    }
  },

  // 상세조건 > 발행일 적용(1)
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '발행일', menu);
    }
  },
  // 상세조건 > 발행일 적용(2)
  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
    } else {
      if (gubun == '01') {
        fromDate.setDate(fromDate.getDate() - 1);
      } else if (gubun == '02') {
        fromDate.setDate(fromDate.getDate() - 7);
      } else if (gubun == '03') {
        fromDate.setMonth(fromDate.getMonth() - 1);
      } else if (gubun == '04') {
        fromDate.setFullYear(fromDate.getFullYear() - 1);
      } else if (gubun == '05') {
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);

      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    btn.setText(settingText);

    me.onView();
  },

  // 상세조건 > 검색어 조회
  onView_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (field.isFormField) {
        if (field.getValue()) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('검색어 설정됨') : replaceLocale('검색어'),
      );

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (field.isFormField) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('검색어'));
  },

  onView_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (field.isFormField) {
        if (field.getValue()) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항'),
      );

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (field.isFormField) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
  },

  onMenu_Show: function (menu, item) {
    var me = this;
    var btn = menu.up('button');
    if (btn && !btn.ytype) return;
    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;
    var btn = menu.up('button');
    if (btn && !btn.ytype) return;

    if (
      item &&
      item.isXType &&
      (item.isXType('textfield') || item.isXType('datefield'))
    ) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onMenu_Hide: function (menu) {
    var me = this;
    me.rClickField = null;
  },

  onFocusEnter: function (field) {
    var me = this;
    var btn = field.up('button');
    if (btn && !btn.ytype) return;

    // 이미 포커스된 경우 중복 호출 방지
    if (me.rClickField && me.rClickField !== field) {
      me.rClickField.focus();
      return;
    }
  },

  onKeyDown: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onBeforeEdit_TAT402: function (editor, context) {
    var me = this;

    if (!me.rModifyAuthFlag) {
      return false;
    }
  },

  onEdit_TAT402: function (editor, context) {
    var me = this;

    if (context.field == 'FOR_AMOUNT' || context.field == 'CURRENCY_RATE') {
      me.onCalForAmt(context);
    }

    if (
      context.field == 'AMOUNT' ||
      context.field == 'CURRENCY_CODE' ||
      context.field == 'CURRENCY_RATE' ||
      context.field == 'FOR_AMOUNT'
    ) {
      me.onCalTAT402(context.grid, context.grid.getStore());
    }
  },

  onCalForAmt: function (context) {
    var me = this;

    const record = context.record;
    // record.set('FOR_AMOUNT', record.get('CURRENCY_RATE') > 0 ? record.get('AMOUNT') / record.get('CURRENCY_RATE') : 0);
    // record.set('AMOUNT', record.get('CURRENCY_RATE') > 0 ? record.get('FOR_AMOUNT') * record.get('CURRENCY_RATE') : 0);
    record.set(
      'AMOUNT',
      record.get('CURRENCY_RATE') > 0
        ? Math.round(record.get('FOR_AMOUNT') * record.get('CURRENCY_RATE'))
        : record.get('AMOUNT') > 0
          ? record.get('AMOUNT')
          : 0,
    );
  },

  onCalTAT402_AfterCheckChange_COPORATE_CARD_FLAG: function (
    checkbox,
    rowIndex,
    checked,
    record,
    eOpts,
  ) {
    var me = this;

    // 체크박스가 속한 grid 찾기
    var grid = checkbox.up('gridpanel');
    var store = grid.getStore();

    me.onCalTAT402(grid, store); // COPORATE_CARD_FLAG 체크박스 변경 시 지출요구액 재계산
  },

  onCopy_Pay: function (view, rowIndex, colIndex, item, e, record, row) {
    var me = this;

    const store = view.getStore();

    const cpRecord = record.copy(null);
    cpRecord.set('PAYSEQ', false);

    store.insert(rowIndex + 1, cpRecord);
  },

  onSearch_ACT_NAME: function (field) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('세부항목 선택'),
      width: '30%',
      height: '50%',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      bodyPadding: 5,
      items: [
        {
          xtype: 'grid',
          flex: 1,
          store: Ext.create('Ext.data.Store', {
            autoLoad: true,
            proxy: {
              type: 'ajax',
              url:
                Ext.manifest.api_url +
                '/com/GroupWare/W0004/jvFrmEA104_10_Window_LIST',
              extraParams: {
                SEARCH_GUBUN: '03',
                EMPLOYEE_NO: gUserId,
              },
              reader: {
                type: 'json',
                rootProperty: 'data',
              },
            },
          }),
          listeners: {
            cellclick: function (
              view,
              td,
              cellIndex,
              record,
              tr,
              rowIndex,
              e,
              eOpts,
            ) {
              const dataIndex = view.getGridColumns()[cellIndex].dataIndex;
              if (dataIndex == 'ACCT_CD') {
                me.onSetACCT_CD(field.up('grid'), record);
                win.close();
              }
            },
          },
          tbar: [
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('통합검색'),
              flex: 1,
              layout: {
                type: 'hbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'searchField',
                  emptyText: replaceLocale('코드, 코드명 검색'),
                  inputType: 'search',
                  flex: 1,
                  checkChangeBuffer: 300,
                  margin: '0 5 0 0',
                  enableKeyEvents: true,
                  listeners: {
                    keyup: function (field, event) {
                      if (event.getKey() == event.ENTER) {
                        const grid = field.up('grid');
                        const store = grid.getStore();
                        me.onFilterStore_ACCT(win, store);
                      }
                    },
                  },
                },
                {
                  xtype: 'button',
                  text: replaceLocale('조회'),
                  iconCls: 'x-fas fa-search',
                  ui: 'default-small',
                  margin: '0 5 0 0',
                  listeners: {
                    click: function (btn) {
                      const grid = btn.up('grid');
                      const store = grid.getStore();
                      me.onFilterStore_ACCT(win, store);
                    },
                  },
                },
                {
                  xtype: 'button',
                  text: replaceLocale('닫기'),
                  iconCls: 'x-fas fa-times',
                  ui: 'default-small',
                  listeners: {
                    click: function () {
                      win.close();
                    },
                  },
                },
              ],
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('계정과목'),
              align: 'center',
              dataIndex: 'GROUP_ACCT_NM',
            },
            {
              text: replaceLocale('세부항목코드'),
              dataIndex: 'ACCT_CD',
              align: 'center',
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';

                var searchString = win.down('#searchField').getValue();
                if (searchString.length > 0) {
                  return me.strMarkRedPlus(searchString, value);
                }

                return value;
              },
            },
            {
              text: replaceLocale('세부항목명'),
              flex: 1,
              dataIndex: 'ACCT_NM',
              renderer: function (value, meta, record) {
                var searchString = win.down('#searchField').getValue();
                if (searchString.length > 0) {
                  return me.strMarkRedPlus(searchString, value);
                }
                return value;
              },
            },
          ],
        },
      ],
    });
    win.show();
  },

  onSetACCT_CD: function (grid, pRecord) {
    var me = this;

    const record = grid.getSelection()[0];

    record.set('GROUP_ACT_NAME', pRecord.get('GROUP_ACCT_NM'));
    record.set('ACT_CODE', pRecord.get('ACCT_CD'));
    record.set('ACT_NAME', pRecord.get('ACCT_NM'));
    record.set('COL_SEQ', pRecord.get('COL_SEQ'));
    record.set('ACT_DESC', pRecord.get('ACCT_DESC'));
  },

  onFilterStore_ACCT: function (win, store) {
    var me = this;

    store.clearFilter();
    var searchValue = win.down('#searchField').getValue();
    if (!!searchValue) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item
                .get('ACCT_CD')
                .toLowerCase()
                .indexOf(searchValue.toLowerCase()) > -1 ||
              item
                .get('ACCT_NM')
                .toLowerCase()
                .indexOf(searchValue.toLowerCase()) > -1
            );
          },
        }),
      ];
      store.filter(filters);
    }
  },

  strMarkRedPlus: function (search, subject) {
    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>",
    );
  },

  onSearch_USE_EMP_NAME: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddUsers');
    win.getController().pCtrl = me;
    win.getController().pLocation = field.up('grid');
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
  },

  onSetSingleUser: function (pGrid, pRecord) {
    var me = this;

    const record = pGrid.getSelection()[0];
    record.set('USE_EMP_CODE', pRecord.get('EMPLOYEE_NO'));
    record.set('USE_EMP_NAME', pRecord.get('BASE_NAME'));
    record.set('USE_DEPT_CODE', pRecord.get('DEPARTMENT_CODE'));
    record.set('USE_DEPT_NAME', pRecord.get('DEPARTMENT_NAME'));
    record.set('PLANT_CODE', pRecord.get('PLANT_CODE'));
    record.set('PLANT_NAME', pRecord.get('PLANT_NAME'));
  },

  onSearch_USE_DEPT_NAME: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddDept');
    win.getController().pCtrl = me;
    win.getController().pLocation = field.up('grid');
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부

    win.show();
  },

  onSetSingleDept: function (pGrid, pRecord) {
    var me = this;

    const record = pGrid.getSelection()[0];
    record.set('USE_DEPT_CODE', pRecord.get('DEPT_CD'));
    record.set('USE_DEPT_NAME', pRecord.get('DEPT_NM'));
  },
});
