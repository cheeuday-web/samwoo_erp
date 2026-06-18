Ext.define( "iPlusERP.view.MA.WMA300.WMA321_WIN01Controller", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA321_WIN01",
  rSelect: 0,
  rSRecord: false,
  pCustCode: false,
  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 뿌려줄 곳
  pSingleFlag: false, // 싱글선택유무
  pParam1: false, // 파라미터1
  pParam2: false, // 파라미터2

  pOrder_No: "",
  pOrder_SeqNo: 0,
  pMaterial_Code: "",
  pWarehouseCode: "",
  pInputDate: "",
  pInputNo: "",
  pInputSeqNo: 0,
  isThere: true,

  init: function () {
    this.control( {
      WMA321_WIN01: {},

      "WMA321_WIN01 grid checkcolumn": {
        // checkchange: this.onCheckChange,
      },
      "WMA321_WIN01 button": {
        click: "onBtnClick",
      },
    } );
  },

  onView_01: function () {
    var me = this;
    var store = me.getViewModel().getStore( "store_01" );

    store.load( {
      params: {
        FACTORY_CODE: gFactoryCode,
        ORDER_NO: me.pOrder_No,
        ORDER_SEQNO: me.pOrder_SeqNo,
        MATERIAL_CODE: me.pMaterial_Code,
        WAREHOUSE_CODE: me.pWarehouseCode,
        INPUT_NO: me.pInputNo,
        INPUT_SEQNO: me.pInputSeqNo
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            console.log( "레코드없음!!!" );
            return;
          }
        }
      },
    } );
  },
  onView_02: function () {
    var me = this;
    var store = me.getViewModel().getStore( "store_02" );
    store.load( {
      params: {
        FACTORY_CODE: gFactoryCode,
        INPUT_NO: me.pInputNo,
        INPUT_SEQNO: me.pInputSeqNo,
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            console.log( "레코드없음!!!" );
            return;
          }
        }
      },
    } );
  },
  onBtnClick: function ( btn ) {
    var me = this;

    switch ( btn.itemId ) {
      // case "btn_Apply": {
      //   me.onBtn_Apply(btn);
      //   break;
      // }
      // case "btn_Apply1": {
      //   me.onBtn_Menu_Click(btn);
      //   break;
      // }
      case "btn_search01": {
        me.onView_01();
        break;
      }
      case "btn_search02": {
        me.onView_02();
        break;
      }
      case "btn_Save": {
        me.onReg();
        break;
      }
      case "btn_Delete": {
        me.onDelete();
        break;
      }
      // case "btn_Search": {
      //   me.onView_SearchField(btn); // 검색어로 조회
      //   break;
      // }
      // case "btn_SearchReset": {
      //   me.onReset_SearchField(btn); // 검색어 초기화
      //   break;
      // }
    }
  },
  // onCheck_grid: function () {
  //   var me = this;
  //   var store = me.getView().down("#grid_01").getStore();
  //   var errCnt = 0;

  //   //유효성 체크
  //   for (var i = 0; i < store.getCount(); i++) {
  //     var rec = store.getAt(i);

  //     if (!rec.get("OUTPUT_WAREHOUSE_CODE") || rec.get("OUTPUT_WAREHOUSE_CODE") == "") {
  //       isTrue = false;
  //     }
  //   }
  // },

  onReg: function () {
    var me = this;
    var store = me.getView().down( "#grid_01" ).getStore();
    var grid = me.getView().down( "#grid_01" );
    var regCnt = 0;
    // 선택체크
    for ( var i = 0; i < store.getCount(); i++ ) {
      var rec = store.getAt( i );
      if ( rec.get( "SELECT" ) ) {
        regCnt++;
      }
    }
    console.log( "11111" );
    if ( regCnt == 0 ) {
      showToast( replaceLocale( "알림" ), replaceLocale( "저장 대상이 없습니다." ) );
      return;
    }
    // 유효성체크
    for ( var i = 0; i < store.getCount(); i++ ) {
      var rec = store.getAt( i );
      if ( rec.get( "LOT_INFO" ) == "" || !rec.get( "LOT_INFO" ) ) {
        showToast( replaceLocale( "알림" ), replaceLocale( "소모 Lot를 선택하세요" ) );
        onCellEditFocus2( i, "LOT_INFO", grid );
        return;
      }
      if ( rec.get( "OUTPUT_WAREHOUSE_CODE" ) == "" || !rec.get( "OUTPUT_WAREHOUSE_CODE" ) ) {
        showToast( replaceLocale( "알림" ), replaceLocale( "소모 Lot를 선택하세요" ) );
        onCellEditFocus2( i, "LOT_INFO", grid );
        return;
      }
    }
    console.log( "222" );
    Ext.MessageBox.show( {
      title: replaceLocale( "알림" ),
      msg: replaceLocale( "저장 하시겠습니까?" ),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: replaceLocale( "예(Y)" ),
        no: replaceLocale( "아니요(N)" ),
      },
      fn: function ( btn ) {
        if ( btn == "yes" ) {
          me.getView().getEl().mask( replaceLocale( "데이터 처리중.." ) );
          //저장
          Ext.Ajax.request( {
            method: "POST",
            url: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_WIN01_01_IUD",
            params: {
              TPR501_VO: Ext.encode( me.onItemsTPR501() ),
              TPR502_VO: Ext.encode( me.onItemsTPR502() ),
              TMA502_VO: Ext.encode( me.onItemsTMA502() ),
              TMA503_VO: Ext.encode( me.onItemsTMA503() ),
              // TPR502_TMA503_VO: Ext.encode(me.onItems_TPR502_TMA503()),
            },
            success: function ( response ) {
              var obj = response.responseText ? Ext.JSON.decode( response.responseText ) : response.responseJson;
              if ( obj && obj.success == "false" ) {
                Ext.MessageBox.show( {
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                } );

                // me.onNew();
                // me.rSelectKey = false;
                me.getView().getEl().unmask();
                return;
              }
              showToast( TITLE_INFO, MESSAGE_REG );
              me.getView().getEl().unmask();
              me.onView_01();
              me.onView_02();
            },
            failure: function () { },
          } );
        }
      },
    } );
  },

  onItemsTPR501: function () {
    var me = this;
    // const record = form.getValues();
    const record = {
      FACTORY_CODE: gFactoryCode,
      OUTPUT_REQ_NO: "",
      REG_DATE: Ext.Date.format( me.pInputDate, "Ymd" ),
      OUT_DATE: Ext.Date.format( me.pInputDate, "Ymd" ),
      ORDER_CHARGE_CODE: gUserId,
      ORDER_DEPT_CODE: gDeptCode,
      CONFIRM_FLAG: "0",
      ETC: "",
      OUTPUT_LINE: "",
      OPMAN_CODE: gUserId,
      CUSTOMER_CODE: me.pCustCode,
      PLANT_CODE: gPlantCode,
      IRU: "IU",
    };

    return record;
  },

  onItemsTPR502: function () {
    var me = this;
    console.log( "me.pInputSeqNo:", me.pInputSeqNo );
    let items = [];
    var grid = me.getView().down( "#grid_01" );
    const store = grid.getStore();
    for ( var i = 0; i < store.getCount(); i++ ) {
      const record = store.getAt( i );

      if ( record.get( "SELECT" ) ) {
        record.set( "FACTORY_CODE", gFactoryCode );
        record.set( "OUT_GBN", "001" ); //생산출고
        record.set( "USE_CODE", "001" ); //생산
        record.set( "OUTPUT_FLAG", "0" );
        record.set( "T_ORDER_NO", me.pOrder_No );
        record.set( "T_ORDER_HISTNO", 1 );
        record.set( "T_ORDER_SEQNO", me.pOrder_SeqNo );
        record.set( "T_ITEM_CODE", me.pMaterial_Code );
        record.set( "CONFIRM_FLAG", "0" );
        record.set( "DRAWING_NO", "" );
        record.set( "OPMAN_CODE", gUserId );
        record.set( "IRU", "IU" );
        record.set( "OUT_DATE", Ext.util.Format.date( me.pInputDate, "Ymd" ) );
        record.set( "OUTPLAN_DATE", Ext.util.Format.date( me.pInputDate, "Ymd" ) );
        record.set( "INPUT_NO", me.pInputNo );
        record.set( "INPUT_SEQNO", me.pInputSeqNo );
        record.set( "REFERENCE", "사급자재 소모처리" );

        Ext.Ajax.request( {
          url: Ext.manifest.api_url + "/com/CS/WCS500/jvWCS503_04_GET_NOW_QTY",
          params: {
            SEARCH_ITEM_NAME: record.get( "MATERIAL_CODE" ),
            OUT_WAREHOUSE_CODE: record.get( "WAREHOUSE_CODE" ),
          },
          async: false,
          success: function ( response ) {
            var obj = JSON.parse( response.responseText );

            if ( obj.length > 0 ) {
              me.rNowQty = Number( obj[ 0 ].STOCK_QTY );
            } else {
              me.rNowQty = 0;
            }
            record.set( "SAVE_TIME_STOCK_QTY", me.rNowQty );
          },
          failure: function () {
            Ext.Msg.alert(
              "알림",
              "선택한 창고의 재고량을 가져오는중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요."
            );
          },
        } );
        items.push( record.data );
      }
    }
    console.log( items );
    return items;
  },
  onItemsTMA502: function () {
    var me = this;
    // const record = form.getValues();
    const record = {
      FACTORY_CODE: gFactoryCode,
      OUTPUT_NO: "",
      OUTPUT_DATE: Ext.util.Format.date( me.pInputDate, "Ymd" ),
      OUTPUT_EMPNO: gUserId,
      OUTPUT_DEPTCD: gDeptCode,
      OPMAN_CODE: gUserId,
      IRU: "IU",
    };

    return record;
  },

  onItemsTMA503: function () {
    var me = this;

    let items = [];

    var grid = me.getView().down( "#grid_01" );
    var store = grid.getStore();

    for ( var i = 0; i < store.getCount(); i++ ) {
      const record = store.getAt( i );
      record.set( "FACTORY_CODE", gFactoryCode );
      record.set( "OUTPUT_NO", "" );
      record.set( "OUTPUT_DATE", me.pInputDate );
      record.set( "OUTPUT_SEQNO", 0 );
      record.set( "MATERIAL_CODE", "" );
      record.set( "OUTPUT_QTY", "" );
      record.set( "OUTPUT_WAREHOUSE_CODE", "" );
      record.set( "OUT_WL_CODE", "" );
      record.set( "LOT_INFO", "" );
      record.set( "INPUT_WAREHOUSE_CODE", "" );
      record.set( "IN_WL_CODE", "" );
      record.set( "REMARK", "입고[" + me.pInputNo + "]의 소모처리" );
      record.set( "T_ORDER_NO", me.pOrder_No );
      record.set( "T_ORDER_SEQNO", me.pOrder_SeqNo );
      record.set( "T_ITEM_CODE", me.pMaterial_Code );

      record.set( "USE_CODE", "001" );
      record.set( "SAVE_TIME_STOCK_QTY", 0 );
      record.set( "OUTPUT_REQ_NO", "" );
      record.set( "MAT_SEQ", "" );
      record.set( "INPUT_NO", me.pInputNo );
      record.set( "INPUT_SEQNO", me.pInputSeqNo );

      record.set( "OPMAN_CODE", gUserId );
      record.set( "IRU", record.get( "DELETE" ) ? "D" : "IU" );
      record.set( "SAVE_TIME_STOCK_QTY", 0 );
      record.set( "SAVE_TIME_STOCK_QTY2", 0 );
      record.set( "SAVE_TIME_STOCK_QTY3", 0 );
      record.set( "SAVE_TIME_STOCK_QTY4", 0 );
      record.set( "SAVE_TIME_STOCK_QTY5", 0 );
      record.set( "SAVE_TIME_STOCK_QTY6", 0 );
      items.push( record.data );
    }

    return items;
  },

  onDelete: function () {
    var me = this;
    var delCnt = 0;
    const grid = me.getView().down( "#grid_02" );
    const store = grid.getStore();
    console.log( "***삭제*" );
    // 선택체크
    for ( var i = 0; i < store.getCount(); i++ ) {
      var rec = store.getAt( i );
      if ( rec.get( "DELETE" ) ) {
        delCnt++;
      }
    }

    if ( delCnt == 0 ) {
      showToast( replaceLocale( "알림" ), replaceLocale( "삭제 대상이 없습니다." ) );
      return;
    }

    Ext.MessageBox.show( {
      title: replaceLocale( "알림" ),
      msg: replaceLocale( "삭제 하시겠습니까?" ),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: replaceLocale( "예(Y)" ),
        no: replaceLocale( "아니요(N)" ),
      },
      fn: function ( btn ) {
        if ( btn == "yes" ) {
          me.getView().getEl().mask( replaceLocale( "데이터 처리중.." ) );
          //저장
          Ext.Ajax.request( {
            method: "POST",
            url: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_WIN01_01_IUD",
            params: {
              TPR502_DELETE_VO: Ext.encode( me.onItemsDeleteVo() ),
            },
            success: function ( response ) {
              var obj = response.responseText ? Ext.JSON.decode( response.responseText ) : response.responseJson;
              if ( obj && obj.success == "false" ) {
                Ext.MessageBox.show( {
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                } );

                me.getView().getEl().unmask();
                return;
              }
              showToast( TITLE_INFO, MESSAGE_DELETE );
              me.getView().getEl().unmask();
              me.onView_02();
              me.onView_01();
            },
            failure: function () { },
          } );
        }
      },
    } );
  },

  onItemsDeleteVo: function () {
    var me = this;
    let items = [];
    var grid = me.getView().down( "#grid_02" );
    const store = grid.getStore();

    for ( var i = 0; i < store.getCount(); i++ ) {
      const record = store.getAt( i );
      if ( record.get( "DELETE" ) ) {
        record.set( "FACTORY_CODE", gFactoryCode );
        record.set( "IRU", "D" );
      }

      items.push( record.data );
    }
    // }
    console.log( items );
    return items;
  },
  onOpenWindow: function ( field, a, b ) {
    var me = this;

    if ( field.itemId == "col_LotInfo" ) {
      var grid = me.getView().down( "#grid_01" );
      var sm = grid.getSelectionModel().getSelection()[ 0 ];
      console.log( "sm: ", sm );
      var win;
      if ( !win ) {
        win = Ext.create( "iPlusERP.view.common.window.FrmSY114_Window" );
        win.getController().pCtrl = me;
        win.getController().pLocation = field;
        win.getController().pSingleFlag = "1";
        win.getController().pParam1 = me.pCustCode;
        win.getController().pParam2 = "";
        win.getController().pParam3 = "4";
        win.down( "#tf_Search" ).setValue( sm.get( "MAT_CODE" ) );
        win.getController().onView();
      }
      win.show();
    }
  },
  onSet_Lot_Single: function ( pRocation, record ) {
    var me = this;

    var grid = pRocation.up( "grid" );

    if ( pRocation.itemId == "col_LotInfo" ) {
      var sm = grid.getSelectionModel().getSelection()[ 0 ];
      sm.set( "LOT_INFO", record.get( "LOT_NO" ) );
      sm.set( "OUTPUT_WAREHOUSE_CODE", record.get( "WAREHOUSE_CODE" ) );
      sm.set( "OUTPUT_WAREHOUSE_NAME", record.get( "WAREHOUSE_NAME" ) );
      sm.set( "OUT_WL_CODE", record.get( "WL_CODE" ) );
      sm.set( "OUT_WL_NAME", record.get( "WL_NAME" ) );
      sm.set( "INPUT_QTY", record.get( "STOCK_QTY" ) );
    }
  },
} );
