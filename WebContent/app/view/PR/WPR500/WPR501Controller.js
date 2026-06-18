/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산실적등록 
 * 파  일  명 : WPR501Controller.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.01.02
 * 수정이력 
 *    1. 2020.01.02
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산실적등록 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR500.WPR501Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR501_CT',

  rSelect: 0,
  rRecord: false,
  rOrderGubuns: '',

  init: function () {
    this.control({
      WPR501_VW: {
        show: this.onShow,
      },
      'WPR501_VW #grid_01': {
        select: this.onSelect,
        cellclick: 'onCellClick_CNT',
      },
      'WPR501_VW #grid_02': {
        edit: this.onGridEdit,
        select: this.onSelectDetail,
      },
      'WPR501_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WPR501_VW fieldset textfield': {
        specialkey: this.onKeyPress,
      },
      'WPR501_VW button': {
        click: this.onBtn_Click,
      },
    });
  },

  onShow: function () {
    var me = this;
  },

  // 조회
  onView: function () {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = me.getViewModel().getStore('gridStore_01'),
      factory_code = me.getView().down('#cboPlant').getValue()
        ? me.getView().down('#cboPlant').getValue().toString()
        : '',
      order_date_from = Ext.util.Format.date(
        me.getView().down('#df_Search01_FromDate').getValue(),
        'Ymd'
      ),
      order_date_to = Ext.util.Format.date(
        me.getView().down('#df_Search01_ToDate').getValue(),
        'Ymd'
      ),
      delivery_date_from = Ext.util.Format.date(
        me.getView().down('#df_Search02_FromDate').getValue(),
        'Ymd'
      ),
      delivery_date_to = Ext.util.Format.date(
        me.getView().down('#df_Search02_ToDate').getValue(),
        'Ymd'
      ),
      order_no = me.getView().down('#serchOrderNo').getValue(),
      search_cust_name = me.getView().down('#serchCustName').getValue(),
      search_item_name = me.getView().down('#SearchItem').getValue(),
      order_gbn = me.getView().down('#cboOrderGbn2').getValue()
        ? me.getView().down('#cboOrderGbn2').getValue().toString()
        : '',
      state_gbn = me.getView().down('#cboState').getValue();

    var store2 = me.getViewModel().getStore('gridStore_02');
    store2.loadData([]); // 빈 배열로 로드

    var store3 = me.getViewModel().getStore('gridStore_03');
    store3.loadData([]); // 빈 배열로 로드

    store.load({
      params: {
        FACTORY_CODE: factory_code,
        ORDER_DATE_FROM: order_date_from,
        ORDER_DATE_TO: order_date_to,
        DELIVERY_DATE_FROM: delivery_date_from,
        DELIVERY_DATE_TO: delivery_date_to,
        ORDER_NO: order_no,
        SEARCH_CUST_NAME: search_cust_name,
        SEARCH_ITEM_NAME: search_item_name,
        ORDER_GUBUN: order_gbn,
        STATE_GBN: state_gbn,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onView_grid02();
            return;
          }

          record = store.findRecord(
            'ORDER_KEY',
            me.rRecord ? me.rRecord.get('ORDER_KEY') : ''
          );
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onGridEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onGridEdit: function (editor, context, eOpts) {
    var me = this;

    switch (context.field) {
      case 'PROD_SDATE': {
        context.record.set('PROD_EDATE', context.record.get('PROD_SDATE'));

        /*			var grid = me.getView().down('#grid_02');
				var rowIndex = grid.getStore().indexOf(context.record); 
				
				//첫번째 레코드의 작업일이 입력되었을 경우 나머지 일자 일괄 수정
				if(rowIndex==0){ 
		            
		            var store = grid.getStore();
		          	var record;
	
			        for (var i = 1; i < store.getCount(); i++) {
			            record = store.getAt(i);		
			            record.set('PROD_SDATE',context.record.get('PROD_SDATE'));
			            record.set('PROD_EDATE',context.record.get('PROD_SDATE'));
			        }
        		}*/
        break;
      }
      case 'WORK_QTY': {
        if (context.record.get('WORK_QTY') > context.record.get('WORKDT_QTY')) {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('생산량이 지시량보다 많습니다!')
          );
          context.record.set('WORK_QTY', 0);
          context.record.set('GOOD_QTY', 0);
          context.record.set('BAD_QTY', 0);
          context.record.set('PROD_RATIO', 0);
          return;
        }

        context.record.set('GOOD_QTY', context.record.get('WORK_QTY'));
        context.record.set('PROD_RATIO', 1 * 100);
        break;
      }
      case 'GOOD_QTY': {
        context.record.set(
          'BAD_QTY',
          context.record.get('WORK_QTY') - context.record.get('GOOD_QTY')
        );
        context.record.set(
          'PROD_RATIO',
          (context.record.get('GOOD_QTY') / context.record.get('WORK_QTY')) *
            100
        );
        break;
      }
      case 'BAD_QTY': {
        context.record.set(
          'GOOD_QTY',
          context.record.get('WORK_QTY') - context.record.get('BAD_QTY')
        );
        context.record.set(
          'PROD_RATIO',
          (context.record.get('GOOD_QTY') / context.record.get('WORK_QTY')) *
            100
        );
        break;
      }
    }
  },
  onInsertLotInfo: function (grid, rowIndex, colIndex) {
    var me = this;
    var record = grid.getStore().getAt(rowIndex);
    var sendData = {
      FACTORY_CODE: record.get('FACTORY_CODE'),
      SYSTEM_LOT_NO: '',
      ITEM_CODE: record.get('ITEM_CODE'),
      PROD_SEQ: record.get('PROD_SEQ'),
      WORK_CODE: record.get('WORK_CODE'),
      INPUT_QTY: record.get('GOOD_QTY'),
      GOOD_QTY: record.get('GOOD_QTY'),
      PROD_DATE: record.get('PROD_EDATE'),
      PRODPLAN_DATE: record.get('PRODPLAN_DATE'),
      PRODPLAN_SEQ: record.get('PRODPLAN_SEQ'),
      PROD_SEQ: record.get('PROD_SEQ'),
      LOT_SEQ: '',
      OPMAN_CODE: gUserId,
      IRU: 'IU',
    };
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_05_IUD',
      method: 'POST',
      async: false,
      params: {
        data: Ext.util.JSON.encode(sendData),
      },
      success: function (response) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('LOT를 생성하였습니다')
        );
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
            '<br><br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },

  onInspect_grid02_row: function (grid, rowIndex, colIndex) {
    var me = this;
    var record = grid.getStore().getAt(rowIndex);

    if (record.get('QC_INSPECT_FLAG') == '0') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('생산실적을 등록하세요!')
      );
      return;
    } else if (record.get('QC_INSPECT_FLAG') == '3') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('이미 검사실적이 등록되었습니다!')
      );
      return;
    } else if (record.get('QC_INSPECT_FLAG') == '2') {
      Ext.MessageBox.show({
        title: '알림',
        msg: '검사의뢰를 취소하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            me.onInspect_grid02_row_action(grid, rowIndex, colIndex, 'D');
          }
        },
      });
    } else if (record.get('QC_INSPECT_FLAG') == '1') {
      Ext.MessageBox.show({
        title: '알림',
        msg: '검사의뢰하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            me.onInspect_grid02_row_action(grid, rowIndex, colIndex, 'IU');
          }
        },
      });
    }
  },
  onInspect_grid02_row_action: function (grid, rowIndex, colIndex, IUD) {
    var me = this;
    var record = grid.getStore().getAt(rowIndex);

    /*    if (record.get('TPR601_EXISTS_FLAG') == '0') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('생산실적을 등록하세요!')
      );
      return;
    }

    if (record.get('INSPECT_REQ_FLAG') == '1') {
		

      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('이미 검사의뢰되었습니다!')
      );
      return;
    }*/

    var sendData = {
      FACTORY_CODE: record.get('FACTORY_CODE'),
      PRODPLAN_DATE: record.get('PRODPLAN_DATE'),
      PRODPLAN_SEQ: record.get('PRODPLAN_SEQ'),
      PROD_SEQ: record.get('PROD_SEQ'),
      INSPECT_REQ_DATE: record.get('INSPECT_REQ_DATE'),
      INSPECT_REQ_FLAG: '1',
      IUD: IUD,
      INSPECT_REQ_MAN_CODE: gUserId,
    };

    var nMsg = '';
    if (IUD == 'IU') {
      nMsg = '검사의뢰하였습니다!';
    } else {
      nMsg = '검사의뢰를 취소했습니다';
    }
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_04_IUD',
      method: 'POST',
      async: false,
      params: {
        data: Ext.util.JSON.encode(sendData),
      },
      success: function (response) {
        grid.getStore().reload();

        Ext.Msg.alert(replaceLocale('알림'), replaceLocale(nMsg));
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
            '<br><br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },
  onView_grid02: function () {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = grid.getStore(),
      cboPlant = me.getView().down('#cboPlant').getValue(),
      main_sm = me.rRecord;

    var gridMat = me.getView().down('#grid_03'),
      storeMat = gridMat.getStore();

    storeMat.clearData();

    store.load({
      params: {
        FACTORY_CODE: main_sm ? main_sm.get('FACTORY_CODE') : cboPlant,
        ORDER_NO: main_sm ? main_sm.get('M_ORDER_NO') : '',
        ORDER_HISTNO: main_sm ? main_sm.get('M_ORDER_HISTNO') : '',
        ORDER_SEQNO: main_sm ? main_sm.get('M_ORDER_SEQNO') : '',
        ITEM_CODE: main_sm ? main_sm.get('ITEM_CODE') : '',
      },
    });
  },
  onCellClick_CNT: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts
  ) {
    var me = this;
    // me.rClickRecord = record;
    me.rRecord = record;
    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

    if (dataIndex == 'CNT') {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },
  //   tab => grid 수주별 품목정보 => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (me.rRecord.get('DIVIDED') && me.rRecord.get('CNT') == undefined) {
      Ext.Msg.alert('알림', '품목을 저장한 후, K/D 정보 설정이 가능합니다.');
      return;
    } else if (me.rRecord.get('CNT') == '설정됨' || me.rRecord.get('DIVIDED')) {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().rSelectRecord = me.rRecord;
      win.getController().rClickRecord = me.rRecord;
      win.getController().rRegFlag = true;
      win.getController().rSearchFlag = true;

      win.show();

      win.on('close', function () {
        me.onView();
      });
    }
  },
  onSelect: function (rowModel, record, idx, eOpts) {
    var me = this;

    if (me.rRecord === record) {
      // 같은 항목 다시 선택 시 로직 미실행(방지)
      return;
    }

    me.rSelect = idx;
    me.rRecord = record;

    me.onView_grid02();
  },
  onReg_grid03: function () {
    var me = this,
      grid = me.getView().down('#grid_03'),
      store = grid.getStore(),
      modifiedRecords = store.getModifiedRecords(),
      removedRecords = store.getRemovedRecords();

    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      record = store.getAt(i);

      if (record.dirty) {
        if (record.get('SELECT_FLAG') == '1') {
          record.set('OPMAN_CODE', gUserId);
          record.set('IRU', 'IU');
        } else {
          record.set('IRU', 'R');
        }
      }
    }

    if (me.onValidCheck_grid03()) {
      store.sync({
        success: function () {
          showToast('알림', '자재투입내역을 저장 하였습니다.');
		  me.onView_grid03();
        },
        failure: function () {
          Ext.Msg.alert(
            '시스템',
            '자재투입내역을 저장하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
          );
        },
		callback: function (records, op, success) {
	        if (success) {
				
	        }
	      },
      });
    }
  },
  onDelete_grid03: function () {
    var me = this,
      grid = me.getView().down('#grid_03'),
      store = grid.getStore(),
      modifiedRecords = store.getModifiedRecords(),
      removedRecords = store.getRemovedRecords();

    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      record = store.getAt(i);

      if (record.dirty) {
        if (record.get('DELETE_FLAG') == '1') {
          record.set('OPMAN_CODE', gUserId);
          record.set('IRU', 'D');
        } else {
          record.set('IRU', 'R');
        }
      }
    }

    if (me.onValidCheck_grid03()) {
      store.sync({
        success: function () {
          showToast('알림', '자재투입내역을 삭제 하였습니다.');
		  me.onView_grid03();
        },
        failure: function () {
          Ext.Msg.alert(
            '시스템',
            '자재투입내역을 저장하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
          );
          return;
        },
		callback: function (records, op, success) {
	        if (success) {
				//me.onView_grid03();
	        }
	      }
      });
    }
  },
  onView_grid03: function () {
    var me = this,
      grid = me.getView().down('#grid_03'),
      store = grid.getStore(),
      cboPlant = me.getView().down('#cboPlant').getValue();

    const gridDetail = me.getView().down('#grid_02');
    var selectedRecord = gridDetail.getSelectionModel().getSelection();

    store.load({
      params: {
        FACTORY_CODE: selectedRecord
          ? selectedRecord[0].getData().FACTORY_CODE
          : cboPlant,
        PRODPLAN_DATE: selectedRecord
          ? selectedRecord[0].getData().PRODPLAN_DATE
          : '',
        PRODPLAN_SEQ: selectedRecord
          ? selectedRecord[0].getData().PRODPLAN_SEQ
          : '',
        PROD_SEQ: selectedRecord ? selectedRecord[0].getData().PROD_SEQ : '0',
      },
    });
  },
  onValidCheck_grid03: function () {
    var me = this,
      grid = me.getView().down('#grid_03'),
      store = grid.getStore(),
      record;

    return true;
  },
  onValidCheck_grid02: function () {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = grid.getStore(),
      record;

    for (var i = 0; i < store.getCount(); i++) {
      record = store.getAt(i);

      if (record.dirty) {
        if (!record.get('PROD_SDATE')) {
          Ext.Msg.alert('알림', '작업일을 선택하세요.');
          return false;
        }

        if (record.get('PROD_STIME').trim() == '') {
          Ext.Msg.alert('알림', '시작시간을 입력하세요.');
          return false;
        } else if (record.get('PROD_STIME').length != 4) {
          Ext.Msg.alert('알림', '시작시간을 다시 입력하세요.');
          return false;
        }

        if (record.get('GOOD_QTY') <= 0) {
          Ext.Msg.alert('알림', '합격량을 입력하세요.');
          return false;
        }

        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
      }
    }

    return true;
  },
  onSelectDetail: function (rowModel, record, idx, eOpts) {
    var me = this;

    me.onView_grid03();
  },

  onCopyRow_02: function (grid, rowIdx, colIdx) {
    var me = this,
      store = grid.getStore(),
      data,
      record,
      qcSeq;

    grid.getSelectionModel().select(rowIdx);
    data = grid.getSelectionModel().getSelection()[0];

    //		if (data.get('TPR601_EXISTS_FLAG')) {
    //			Ext.Msg.alert('알림', '저장된 데이터는 변경하실 수 없습니다.');
    //			return;
    //		}

    record = {
      FACTORY_CODE: data.get('FACTORY_CODE'),
      PRODPLAN_DATE: data.get('PRODPLAN_DATE'),
      PRODPLAN_SEQ: data.get('PRODPLAN_SEQ'),
      ORDER_NO: data.get('ORDER_NO'),
      ORDER_HISTNO: data.get('ORDER_HISTNO'),
      ORDER_SEQNO: data.get('ORDER_SEQNO'),
      PROD_SEQ: 0,
      ITEM_CODE: data.get('ITEM_CODE'),
      WORK_CODE: data.get('WORK_CODE'),
      WORK_SEQ: data.get('WORK_SEQ'),
      WORK_CNT: data.get('WORK_CNT'),
      PROD_SDATE: data.get('PROD_SDATE'),
      PROD_STIME: data.get('PROD_STIME'),
      PROD_EDATE: data.get('PROD_EDATE'),
      PROD_ETIME: data.get('PROD_ETIME'),
      GOOD_QTY: 0,
      BAD_QTY: 0,
      PROD_WORKER: data.get('PROD_WORKER'),
      PROD_REMARK: data.get('PROD_REMARK'),
      LAST_FLAG: data.get('LAST_FLAG'),
      TPR601_EXISTS_FLAG: false,
      ITEM_NAME: data.get('ITEM_NAME'),
      MATERIAL_SPEC: data.get('MATERIAL_SPEC'),
      WORK_NAME: data.get('WORK_NAME'),
      WORK_QTY: data.get('WORK_QTY'),
      PROD_WORKER_NAME: data.get('PROD_WORKER_NAME'),
	  QC_INSPECT_FLAG: '0',
      PROD_RATIO: 0,

      PROD_ITEM_CODE: data.get('PROD_ITEM_CODE'),
      PROD_ITEM_NAME: data.get('PROD_ITEM_NAME'),
      PROD_ITEM_SPEC: data.get('PROD_ITEM_SPEC'),

      //			AGG_PROD_RATIO: data.get('AGG_PROD_RATIO')
    };

    store.insert(rowIdx + 1, record);
  },

  onReg_grid02: function () {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = grid.getStore(),
      modifiedRecords = store.getModifiedRecords(),
      removedRecords = store.getRemovedRecords();

    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    if (me.onValidCheck_grid02()) {
      store.sync({
        success: function () {
          showToast('알림', '공정별 실적을 저장 하였습니다.');
          me.onView();
        },
        failure: function () {
          Ext.Msg.alert(
            '시스템',
            '공정별 실적을 저장하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
          );
          return;
        },
      });
    }
  },

  onValidCheck_grid02: function () {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = grid.getStore(),
      record;

    for (var i = 0; i < store.getCount(); i++) {
      record = store.getAt(i);

      if (record.dirty) {
        if (!record.get('PROD_SDATE')) {
          Ext.Msg.alert('알림', '작업일을 선택하세요.');
          return false;
        }

        if (record.get('PROD_STIME').trim() == '') {
          Ext.Msg.alert('알림', '시작시간을 입력하세요.');
          return false;
        } else if (record.get('PROD_STIME').length != 4) {
          Ext.Msg.alert('알림', '시작시간을 다시 입력하세요.');
          return false;
        }

        if (record.get('GOOD_QTY') <= 0) {
          Ext.Msg.alert('알림', '합격량을 입력하세요.');
          return false;
        }

        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
      }
    }

    return true;
  },

  /*
   *  저장된 생산실적을 삭제하는 기능
   *  입고 처리가 된 경우에는 수정/삭제를 할 수 없음.
   *  대상 공정 이후의 공정에 저장된 실적 정보가 있을 경우 삭제할 수 없음.
   */
  onDelete_grid02_row: function (grid, rowIndex, colIndex) {
    grid.getSelectionModel().select(rowIndex);

    var me = this,
      store = grid.getStore(),
      sm = grid.getSelectionModel().getSelection()[0],
      next_record = store.getAt(rowIndex + 1);

    if (sm.get('PROD_SEQ') == 0) {
      Ext.Msg.alert('알림', '등록되지 않은 실적입니다.');
      return;
    }
	
	if (sm.get('INPUT_QTY') > 0) {
      Ext.Msg.alert('알림', '입고처리가 완료된 실적은 삭제하실 수 없습니다.');
      return;
    } 
		
    if (sm.get('TOT_INSPECT_QTY') > 0) {
      Ext.Msg.alert('알림', '제품검사가 진행된 실적은 삭제하실 수 없습니다.');
      return;
    } 
	if (sm.get('MAT_OUTPUT_QTY') > 0) {
      Ext.Msg.alert('알림', '소모처처리가 진행된 실적은 삭제하실 수 없습니다.');
      return;
    } 
		
	
      Ext.MessageBox.show({
        title: '알림',
        msg: '해당 공정의 Lot 정보들도 함께 삭제됩니다.<br>정말 삭제하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            sm.set('OPMAN_CODE', gUserId);
            sm.set('IUD', 'D');
            store.remove(sm);

            store.sync({
              success: function () {
                showToast('알림', '삭제 하였습니다.');
                me.onView_grid02();
              },
            });
          }
        },
      });

  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 접수일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 반출일 적용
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
      case 'onReg_grid02': {
        me.onReg_grid02();
        break;
      }
      case 'onReg_grid03': {
        me.onReg_grid03();
        break;
      }
      case 'onDelete_grid03': {
        me.onDelete_grid03();
        break;
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this,
      btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '수주일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '납기일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (btn.itemId == 'btn_SearchDate02') {
        fromDate = null;
        toDate = null;
      }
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

  onView_SearchField: function (btn) {
    var me = this,
      search1 = me.getView().down('#serchCustName').getValue(),
      search2 = me.getView().down('#SearchItem').getValue(),
      search3 = me.getView().down('#serchOrderNo').getValue(),
      menu = btn.up('toolbar').ownerCt;

    if (search1 || search2 || search3) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#serchCustName').setValue('');
    me.getView().down('#SearchItem').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this,
      opt1 = me.getView().down('#cboPlant').getValue(),
      opt3 = me.getView().down('#cboOrderGbn2').getValue(),
      menu = btn.up('toolbar').ownerCt;

    if (opt1 || opt3) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    //me.getView().down('#cboPlant').setValue(gPlantCode);
    //me.getView().down('#cboOrderGbn2').setValue(['1', '3']);
    me.getView().down('#cboState').setValue('3');
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    if (item && item.xtype == 'textfield') {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  onRenderer_OrderGbn: function (value) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_OrderGbn');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onRenderer_datetime: function (value, metaData) {
    var me = this;

    if (value == '') {
      return '00:00';
    }

    return value.substring(0, 2) + ':' + value.substring(2, 4);
  },

  // LOT생성 셀 클릭 이벤트
  oncelldblclick: function (
    grid,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts
  ) {
    var me = this,
      exists_flag = record.get('TPR601_EXISTS_FLAG'),
      last_flag = record.get('LAST_FLAG');

    if (cellIndex == 10 && last_flag == '1') {
      if (exists_flag == '0') {
        Ext.Msg.alert('알림', '실적이 등록된 경우에만 LOT 생성이 가능합니다.');
        return;
      } else if (exists_flag == '1') {
        me.onOpenWindow_LOT(record);
      }
    }
  },

  // LOT생성 도움화면
  onOpenWindow_LOT: function (record) {
    var me = this,
      win;

    if (!win) {
      win = Ext.create('iPlusERP.view.PR.WPR500.WPR501_WIN02');
      win.getController().pCtrl = me;
      win.getController().pLocation = '';
      win.getController().pParam1 = record;
      win.getController().pParam2 = 'WPR501';
    }
    win.show();
  },

  // 도움화면
  onOpenWindow: function (field) {
    var me = this,
      win,
      grid = field.up('grid'),
      sm = grid.getSelectionModel().getSelection()[0],
      factory_code = gFactoryCode,
      workCode = sm ? sm.get('WORK_CODE') : '';

    switch (field.name) {
      case 'PROD_WORKER_NAME': {
        if (!win) {
          win = Ext.create('iPlusERP.view.PR.WPR500.WPR501_WIN01');
          win.getController().pCtrl = me;
          win.getController().pLocation = field;
          win.getController().pParam1 = factory_code;
          win.getController().pParam2 = workCode;
        }
        win.show();
        break;
      }
    }
  },

  // 도움화면에서 받아온 값을 요청한 위치에 알맞게 세팅
  onSet_Result: function (location, record) {
    var me = this,
      grid = location.up('grid'),
      sm = grid.getSelectionModel().getSelection()[0];

    switch (location.dataIndex) {
      case 'PROD_WORKER_NAME': {
        sm.set('PROD_WORKER_NAME', record.get('WORKER_NAME'));
        sm.set('PROD_WORKER', record.get('WORK_EMPNO'));
        break;
      }
    }
  },
});
