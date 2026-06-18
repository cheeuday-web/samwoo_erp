/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>구매단가 등록 
 * 파  일  명 : WCO315_VW.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2017.11.08
 * 수정이력 
 *    1. 2017.11.08
 *       - 수정자   : 박선희
 *       - 수정내역 :  
 *    2. 2019.10.16
 *       - 수정자   : 김창영
 *       - 수정내역 : 구매/가공단가 등록 form 삭제, grid 행추가,삭제 추가

 * 설      명 : 구매단가를 등록하는 controller
 ***************************************************************************/
Ext.define( 'iPlusERP.controller.CO.WCO310.WCO315_CT', {
  extend: 'Ext.app.ViewController', //controller

  alias: 'controller.WCO315_CT', //alias : WCO315_CT

  newSelect: false, //newSelect 전역변수 false
  rSelect01: 0, //rSelect01 전역변수 0
  rSelect02: 0, //rSelect02 전역변수 0
  rSelectCustomer: '',

  init: function () {
    //view 시작 컨트롤
    this.control( {
      WCO315_VW: {},
      'WCO315_VW textfield': {
        keypress: 'onKeyPress', //textfield key 눌렀을시 실행되는 함수
        change: this.onChange,
      },
      'WCO315_VW grid': {
        select: this.onSelect, //grid 선택
      },
      'WCO315_VW checkcolumn': {
        beforecheckchange: this.onbeforecheckchange, // check box 1개만 체크
      },
      'WCO315_VW button': {
        click: this.onBtnClick,
      },
      'WCO315_VW #grid_Unit_Purchase textfield': {
        keydown: this.onKeyDown,
      },
    } );

    this.onSet_cboStore_OrderGBN(); // 발주구분
    this.onSet_cboStore_PriceUnit(); // 단가단위
    this.onSet_cboStore_Currency(); // 통화구분
    this.onInit();

    //		onSetCommonCombo(this, 'storeCombo_01', '126'); // 등록여부
    //		onSetCommonCombo(this, 'storeCombo_VatFlag', '537'); // 부가세구분
    //		onSetCommonCombo(this, 'storeCombo_VatInFlag', '531'); // 부가세구분
    //		this.onSet_BeginValue();
    this.onSet_btn(); //버튼 비활성화
  },

  onView_SearchField: function ( btn ) {
    var me = this;

    var search1 = me.getView().down( '#tf_MaterialCode' ).getValue(),
      search2 = me.getView().down( '#tf_MaterialName' ).getValue(),
      search3 = me.getView().down( '#tf_MaterialSpec' ).getValue(),
      search4 = me.getView().down( '#CUSTOMER_NAME' ).getValue();
    if ( search1 || search2 || search3 || search4 ) {
      btn.up( 'button' ).setText( '검색어 설정됨' );
    } else {
      btn.up( 'button' ).setText( '검색어' );
    }

    var menu = btn.up( 'toolbar' ).ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_SearchField: function ( btn ) {
    var me = this;

    btn.up( 'button' ).setText( '검색어' );

    me.getView().down( '#tf_MaterialCode' ).setValue( '' );
    me.getView().down( '#tf_MaterialName' ).setValue( '' );
    me.getView().down( '#tf_MaterialSpec' ).setValue( '' );
    me.getView().down( '#CUSTOMER_NAME' ).setValue( '' );
  },

  onView_OptionField: function ( btn ) {
    var me = this;

    var opt1 = me.getView().down( '#combo_01' ).getValue();
    if ( opt1 ) {
      btn.up( 'button' ).setText( '선택사항 설정됨' );
    } else {
      btn.up( 'button' ).setText( '선택사항' );
    }

    var menu = btn.up( 'toolbar' ).ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField: function ( btn ) {
    var me = this;

    btn.up( 'button' ).setText( '등록여부' );

    me.getView().down( '#combo_01' ).setValue( '' );
  },

  onView_OptionField02: function ( btn ) {
    var me = this;

    var opt1 = me.getView().down( '#panel_01' ).getValue();
    if ( opt1 ) {
      btn.up( 'button' ).setText( '선택사항 설정됨' );
    } else {
      btn.up( 'button' ).setText( '선택사항' );
    }

    var menu = btn.up( 'toolbar' ).ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField02: function ( btn ) {
    var me = this;

    btn.up( 'button' ).setText( '품목계정' );

    me.getView().down( '#panel_01' ).setValue( '' );
  },

  onReg: function () {
    var me = this;

    var grid = me.getView().down( '#grid_Unit_Purchase' ); //grid_Unit_Purchase itemid 로 찾음
    var store = grid.getStore(); //grid store를 get
    var grid_02 = me.getView().down( '#grid_UnitPurchase_Records' );
    var store_02 = grid_02.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    var default_cnt = 0;

    if ( modifiedRecords.length == 0 && removedRecords.length == 0 ) {
      //수정된 갯수와, 삭제된 갯수가 0일때
      Ext.Msg.alert( '알림', '변경된 내역이 없습니다.' ); //Msg박스 출력
      return; //종료
    }

    for ( var i = 0; i < store.getCount(); i++ ) {
      //for문 i=0부터 i<스토어에 레코드수만큼 1씩증가
      var record = store.getAt( i ); //스토어에 지정된 인덱스에서 레코드

      if ( record.get( 'DEFAULT_CUST' ) ) {
        default_cnt++;
      }

      if ( !record.get( 'CUSTOMER_NAME' ) ) {
        //record에서 CUSTOMER_NAME get 못했을때
        Ext.Msg.alert( '알림', '거래처명을 선택하세요.' );
        onCellEditFocus2( store.getCount() - 1, 'CUSTOMER_NAME', grid ); //CUSTOMER_NAME로 포커스가 맞춰짐
        return;
      }

      if ( !record.get( 'UPRICE_UNIT' ) ) {
        Ext.Msg.alert( '알림', '단가단위를 입력하세요.' );
        onCellEditFocus2( store.getCount() - 1, 'UPRICE_UNIT', grid );
        return;
      }

      if ( !record.get( 'FOR_UPRICE' ) ) {
        Ext.Msg.alert( '알림', '외화단가를 입력하세요' );
        onCellEditFocus2( store.getCount() - 1, 'FOR_UPRICE', grid );
        return;
      }
      /********************************************
      ** 사용자 요청에 의해 적용일 체크 로직 제거
      ** 요청자 : 이진영 대리
      ** 요청일자 : 2026-02-06
      ********************************************/
      // if (!record.get('APPLY_DATE')) {
      //   Ext.Msg.alert('알림', '적용일을 선택하세요.');
      //   onCellEditFocus2(store.getCount() - 1, 'APPLY_DATE', grid);
      //   return;
      // }


      if ( record.dirty ) {
        record.set( 'OPMAN_CODE', gUserId ); // record에 있는 OPMAN_CODE 를 gUserId로 세팅
        record.set( 'IRU', 'IU' ); // record에 있는 IUD 를 IU로 세팅
      }
    }

    if ( store.getCount() > 0 ) {
      if ( default_cnt == 0 ) {
        Ext.Msg.alert( '알림', '기본거래처를 선택해주세요.' );
        return;
      }
    }

    store.sync( {
      success: function () {
        // 서버에 전달 성공했을씨 showToast 출력
        showToast( '알림', '저장하였습니다.' );
      },
      callback: function () {
        store.reload(); // 함수 성공후 store 새로고침
        store_02.reload();
      },
    } );
  },

  /*	onSet_BeginValue: function() {
    var me = this;
  	
    var grid = me.getView().down('#grid_Unit_Purchase');
    var store = grid.getStore();
  	
    var form = me.getView().down('#form_Unit_Purchase');
  	
    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each(fields, function(field){
      field.beginValue = field.originalValue;
      field.dirtyCls = 'fieldDirtyCls01';
    });
  },
  */
  onInit: function () {
    var me = this;

    me.onSetCombo_MaterialFlag(); //품목계정
    // me.onSetPanel(); // 품목계정 패널
  },

  onKeyPress: function ( textfield, event, options ) {
    if ( event.getKey() == event.ENTER ) {
      //Key와 ENTER 가 같다

      this.onView(); //onView 함수 호출
    }
  },
  onSetCombo_MaterialFlag: function () {
    var me = this;

    var store = this.getViewModel().getStore( 'panelStore_MaterialFlag' );
    store.load( {
      params: {
        // TAC_CODE: "A0402",
        TAC_CODE: 'A0403',
        DR_CR_FLAG: '0',
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          me.getView().down( '#panel_01' ).setValue( '1120802' );
        }
      },
    } );
  },
  onSetPanel: function () {
    // 품목계정 패널
    var me = this;

    var items = []; //배열선언

    var store = this.getViewModel().getStore( 'panelStore_MaterialFlag' );
    store.load( {
      params: {
        TAC_CODE: 'A0402', // 공통으로 품목계정 가져옴 (상품 & 자재)
        DR_CR_FLAG: '0', //DR_CR_FLAG 파라미터로 0을 보냄
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          store.each( function ( record, index ) {
            // 돌면서 배열 만듬
            items.push( {
              boxLabel: record.get( 'CODE_NAME' ).trim(), // text 값
              name: 'chk_01', // 체크된 값 가져올때 reference.name
              margin: '0 0 -7 0',
              //margin: (index==store.getCount()-1) ? '' : '0 0 -10 0', // panel박스에서 text값이 잘려서 나올때 적용하기
              inputValue: record.get( 'CODE_ID' ).trim(), //value 값
            } );
          } );

          me.getView().lookup( 'panel_01' ).add( {
            xtype: 'checkboxgroup',
            reference: 'cbg_01', // 체크된 값 가져올때 reference.name
            columns: 1,
            padding: '0 0 0 10',
            vertical: true,
            items: items,
          } );
        }
      },
    } );
  },

  onSet_cboStore_OrderGBN: function () {
    //발주구분
    var me = this;

    var store = this.getViewModel().getStore( 'cboStore_OrderGBN' ); //cboStore_OrderGBN store를 get
    store.load( {
      callback: function ( records, op, success ) {
        //콜백함수 비동기식처리
        if ( success ) {
          //성공했을때
          if ( records.length == 0 ) {
            //record 갯수가 0일때
            return; //함수 종료
          }
        }
      },
    } );
  },

  onRenderer_GBN: function ( value, meta, record ) {
    var me = this;

    var store = this.getViewModel().getStore( 'cboStore_OrderGBN' );
    if ( value ) {
      //value true 일때
      var record = store.findRecord( 'GBN_CODE', value ); //store에 있는 GBN_CODE value 값을 찾고
      if ( record ) {
        //record true일때
        return record.get( 'GBN_NAME' ); //GBN_NAME 반환
      }
    }
  },

  onRenderer_VAT_FLAG_NM: function ( value, meta, record ) {
    var me = this;

    var store = this.getViewModel().getStore( 'storeCombo_VatFlag' );
    if ( value ) {
      //value true 일때
      var record = store.findRecord( 'CODE_ID', value ); //store에 있는 CODE_ID2 value 값을 찾고
      if ( record ) {
        //record true일때
        return record.get( 'CODE_NAME' ); //CODE_NAME_FULL 반환
      }
    }
  },

  onRenderer_VAT_IN_FLAG_NM: function ( value, meta, record ) {
    var me = this;

    var store = this.getViewModel().getStore( 'storeCombo_VatInFlag' );
    if ( value ) {
      var record = store.findRecord( 'CODE_ID', value );
      if ( record ) {
        return record.get( 'CODE_NAME' );
      }
    }
  },

  onRenderer_CODE: function ( value, meta, record ) {
    var me = this;

    var store = this.getViewModel().getStore( 'cboStore_Currency' );
    if ( value ) {
      var record = store.findRecord( 'CODE_', value );
      if ( record ) {
        return record.get( 'CODE_NAME' );
      }
    }
  },

  onSet_cboStore_PriceUnit: function () {
    //단가단위
    var me = this;

    var store = this.getViewModel().getStore( 'cboStore_PriceUnit' );
    store.load( {
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
          }
        }
      },
    } );
  },

  onSet_cboStore_Currency: function () {
    //외화통화 combo
    var me = this;

    var store = this.getViewModel().getStore( 'cboStore_Currency' );
    store.load( {
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
          }
        }
      },
    } );
  },

  onView: function () {
    var me = this;

    //		var MATERIAL = me.getView().lookup('cbg_01').getValue(); 		// 품목계정 메뉴들 value만 가져오기

    var MATERIAL_FLAG = me.getView().down( '#panel_01' ).getValue().toString(); // 품목계정 메뉴들 value만 가져오기

    var grid = me.getView().down( '#grid_Material' );
    var store = me.getViewModel().getStore( 'gridStore_Material' );

    store.load( {
      params: {
        MATERIAL_CODE: me.getView().down( '#tf_MaterialCode' ).getValue(), //tf_MaterialCode의 value 값을 파라미터로 보냄
        MATERIAL_NAME: me.getView().down( '#tf_MaterialName' ).getValue(),
        MATERIAL_SPEC: me.getView().down( '#tf_MaterialSpec' ).getValue(),
        CUSTOMER_NAME: me.getView().down( '#CUSTOMER_NAME' ).getValue(),
        // MATERIAL_FLAG: MATERIAL.chk_01 ? MATERIAL : "", // value.name으로 접근해서 true면 value값 false면 빈값
        MATERIAL_FLAG: MATERIAL_FLAG,
        REG_FLAG: me.getView().down( '#combo_01' ).getValue(),
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
          }

          var record1 = store.findRecord( 'MATERIAL_CODE', me.rSelectCustomer ); //store에서 CUSTOMER_CODE 값에 ''을 찾음
          var record2 = store.findRecord(
            'MATERIAl_NAME',
            me.rSelectCustomer,
            0,
            true,
            true
          );
          var record = record1 ? record1 : record2;

          if ( record ) {
            me.rSelect01 = store.indexOf( record );
          } else {
            me.rSelect01 = 0;
          }

          grid.getView().refresh();
          grid.view.bufferedRenderer.scrollTo( me.rSelect01, false );
          grid.getView().focusRow( me.rSelect01 );
          grid.getSelectionModel().select( me.rSelect01 ); //grid에서 레코드를 선택
        }
      },
    } );
  },

  onView2: function ( pMaterial ) {
    var me = this;

    //		var MATERIAL = me.getView().lookup('cbg_01').getValue(); 		// 품목계정 메뉴들 value만 가져오기

    var MATERIAL = ''; // 품목계정 메뉴들 value만 가져오기
    var grid = me.getView().down( '#grid_Material' );
    var store = me.getViewModel().getStore( 'gridStore_Material' );

    store.load( {
      params: {
        MATERIAL_CODE: pMaterial, //tf_MaterialCode의 value 값을 파라미터로 보냄
        MATERIAL_NAME: me.getView().down( '#tf_MaterialName' ).getValue(),
        MATERIAL_SPEC: me.getView().down( '#tf_MaterialSpec' ).getValue(),
        CUSTOMER_NAME: me.getView().down( '#CUSTOMER_NAME' ).getValue(),
        MATERIAL_FLAG: MATERIAL.chk_01 ? MATERIAL : '', // value.name으로 접근해서 true면 value값 false면 빈값
        REG_FLAG: me.getView().down( '#combo_01' ).getValue(),
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
          }

          var record1 = store.findRecord( 'MATERIAL_CODE', me.rSelectCustomer ); //store에서 CUSTOMER_CODE 값에 ''을 찾음
          var record2 = store.findRecord(
            'MATERIAl_NAME',
            me.rSelectCustomer,
            0,
            true,
            true
          );
          var record = record1 ? record1 : record2;

          if ( record ) {
            me.rSelect01 = store.indexOf( record );
          } else {
            me.rSelect01 = 0;
          }

          grid.getView().refresh();
          grid.view.bufferedRenderer.scrollTo( me.rSelect01, false );
          grid.getView().focusRow( me.rSelect01 );
          grid.getSelectionModel().select( me.rSelect01 ); //grid에서 레코드를 선택
        }
      },
    } );
  },

  onView3: function ( pMATERIAL_CODE ) {
    var me = this;

    var grid = me.getView().down( '#grid_Material' );
    var store = me.getViewModel().getStore( 'gridStore_Material' );

    store.load( {
      params: {
        MATERIAL_CODE: pMATERIAL_CODE,
        MATERIAL_NAME: '',
        MATERIAL_SPEC: '',
        CUSTOMER_NAME: '',
        MATERIAL_FLAG: '',
        REG_FLAG: '0',
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
          }

          const findRecord = store.findRecord(
            'MATERIAL_CODE',
            pMATERIAL_CODE ? pMATERIAL_CODE : '',
            0,
            false,
            false,
            true
          );
          me.rSelectRecord = findRecord ? findRecord : store.getAt( 0 );

          me.getView().down( '#tf_MaterialCode' ).setValue( pMATERIAL_CODE );
          grid.setSelection( me.rSelectRecord );
          grid.getView().focusRow( me.rSelectRecord, true );
        }
      },
    } );
  },

  onView_UnitP_Rcrd: function ( rec ) {
    // 구매단가 이력 탭 뷰
    var me = this;

    var store = me.getViewModel().getStore( 'gridStore_UnitPurchase_Records' );
    store.load( {
      params: {
        MATERIAL_CODE: rec.get( 'MATERIAL_CODE' ),
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
          }
        }
      },
    } );
  },
  onBtn_InputHistory: function ( rec ) {
    // 구매단가 이력 탭 뷰
    var me = this;
    var store = me.getViewModel().getStore( 'gridStore_History' );
    store.load( {
      params: {
        FACTORY_CODE: gFactoryCode,
        FROM_DATE: Ext.util.Format.date(
          me.getView().down( '#date' ).getValue(),
          'Ymd'
        ),
        TO_DATE: Ext.util.Format.date(
          me.getView().down( '#date_01' ).getValue(),
          'Ymd'
        ),
        MATERIAL_CODE: me.newSelect.get( 'MATERIAL_CODE' ),
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
          }
        }
      },
    } );
  },

  onSelect: function ( rowmodel, record, index, eOpts ) {
    //선택 할때 실행되는 함수
    var me = this;

    switch ( rowmodel.view.grid.itemId ) {
      case 'grid_Material': {
        //itemId가 grid_Material
        me.rSelect01 = index; //index 선언
        me.newSelect = record;
        me.onView_Unit_Purchase( record ); // 구매단가 탭 리스트
        me.onView_UnitP_Rcrd( record ); // 구매단가 이력 탭 리스트

        me.getView().down( '#onBtn_New' ).setDisabled( false ); //onBtn_New 버튼 활성화
        me.getView().down( '#onBtn_Delete' ).setDisabled( false ); //onBtn_Delete 버튼 활성화
        me.getView().down( '#btn_AddCustomer01' ).setDisabled( false ); //btn_AddCustomer01 버튼 활성화
        break;
      }
      case 'grid_Unit_Purchase': {
        me.newSelect = false; //newSelect는 false
        me.rSelect02 = index; //rSelect02는 index
        //				me.onSet_SetUnitPurchase(record);							// onSet_SetUnitPurchase함수에 record 파라미터 보냄
        break;
      }
    }
  },

  onSet_btn: function () {
    var me = this;

    me.getView().down( '#onBtn_New' ).setDisabled( true ); //onBtn_New 비활성화
    me.getView().down( '#onBtn_Delete' ).setDisabled( true ); //onBtn_Delete 비활성화
    me.getView().down( '#btn_AddCustomer01' ).setDisabled( true ); //btn_AddCustomer01 비활성화
  },

  onView_Unit_Purchase: function ( rec ) {
    var me = this;

    var grid = me.getView().down( '#grid_Unit_Purchase' );
    var store = me.getViewModel().getStore( 'gridStore_Unit_Purchase' );
    store.load( {
      params: {
        MATERIAL_CODE: rec.get( 'MATERIAL_CODE' ), //MATERIAL_CODE 파라미터 보냄
      },
      callback: function ( records, op, success ) {
        if ( success ) {
          if ( records.length == 0 ) {
            return;
            /*	var form = me.getView().down('#form_Unit_Purchase');
          	
            var fields = form.getForm().getFields().items;
            Ext.each(fields, function(field){
            	
                field.originalValue = field.beginValue;
            });
            form.reset();
            return;*/
          }
          //					grid.getSelectionModel().select((me.newSelect) ? store.getCount()-1 : me.rSelect02);
        }
      },
    } );
  },

  /*	onSet_SetUnitPurchase: function(rec) {
    var me = this;
      	
    var form = me.getView().down('#form_Unit_Purchase').getForm();
  	
  	
    form.reset();				
    form.loadRecord(rec);
  	
  },
  */
  onBtnClick: function ( btn ) {
    var me = this;

    switch ( btn.itemId ) {
      case 'onBtn_New': {
        me.onBtn_New( btn );
        break;
      }
      case 'onBtn_Delete': {
        me.onBtn_Delete( btn );
        break;
      }
      case 'btn_AddCustomer01': {
        // 거래처 추가
        me.onBtn_AddCustomer( btn );
        break;
      }
      case 'btn_Search': {
        me.onView_SearchField( btn ); // 검색어로 조회
        break;
      }
      case 'btn_SearchReset': {
        me.onReset_SearchField( btn ); // 검색어 초기화
        break;
      }
      case 'btn_OptionApply': {
        me.onView_OptionField( btn ); // 선택사항 적용
        break;
      }
      case 'btn_OptionReset': {
        me.onReset_OptionField( btn ); // 선택사항 초기화
        break;
      }
      case 'btn_OptionApply02': {
        me.onView_OptionField( btn ); // 품목계정 적용
        break;
      }
      case 'btn_OptionReset': {
        me.onReset_OptionField( btn ); // 품목계정 초기화
        break;
      }

      case 'btnInHistory': {
        me.onBtn_InputHistory( btn );
        break;
      }
    }
  },

  onBtn_New: function ( btn ) {
    var me = this;

    var grid = me.getView().down( '#grid_Unit_Purchase' );
    var store = grid.getStore();
    var grid_01 = me.getView().down( '#grid_Material' );
    var sm = grid_01.getSelectionModel().getSelection()[ 0 ];
    //		var record = store.findRecord('ORDER_GBN_NAME', value);

    var record = {
      MATERIAL_CODE: sm.get( 'MATERIAL_CODE' ), //grid_01 MATERIAL_CODE 가져옴
      DEFAULT_CUST: false, //체크박스 false
      CUSTOMER_CODE: '',
      CUSTOMER_NAME: '',
      INPUT_UPRICE: sm.get( 'INPUT_UPRICE' ), //grid_01에 INPUT_UPRICE 가져옴
      FOR_UPRICE: sm.get( 'FOR_UPRICE' ),
      INPUT_UPRICE2: sm.get( 'INPUT_UPRICE2' ),
      FOR_UPRICE2: sm.get( 'FOR_UPRICE2' ),
      ORDER_GBN_CODE: '001', //발주구분 초기값 001
      UPRICE_UNIT: '001', //단가단위 초기값 001
      VAT_FLAG: '1', //부가세구분 초기값 1
      VAT_IN_FLAG: '1', //부가세포함여부 초기값 0
      CURRENCY_CODE: '000001', //외화통화 초기값 000001
      APPLY_DATE: getServerDateSync(), //적용일 초기값 현재날짜
      BASE_NAME: '',
      OPTIME: '',
      IRU: 'IU',
    };

    store.add( record ); //store에 record 추가
    onCellEditFocus2( store.getCount() - 1, 'CUSTOMER_NAME', grid ); //CUSTOMER_NAME 포커스맞춤
  },

  /*onBtn_Reg: function(btn) {		
    	
    var me = this;
  	
    var grid = me.getView().down('#grid_Material');
    var sm = grid.getSelectionModel().getSelection()[0];
  	
    var form = me.getView().down('#form_Unit_Purchase').getForm(),
    values = form.getFieldValues();
  	
    if (form.isValid()) { // form 유효성 검사
      form.submit({
        url: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO315_02_IUD',
        params: {
          MATERIAL_CODE: sm.get('MATERIAL_CODE'),
          OPMAN_CODE: gUserId,
          IRU: 'IU'
        },
        waitMsg: '구매단가 저장중...',
        success: function(fp, res) {
        	
          showToast('알림', '저장 하였습니다.');
          me.onView_Unit_Purchase(sm);
        	
        },
        failure: function(response, request) {
          Ext.Msg.alert('시스템', '구매단가를 저장하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
        }
      });
    }
  },*/

  onBtn_Delete: function ( btn ) {
    var me = this;

    var grid = me.getView().down( '#grid_Unit_Purchase' ); // grid 컴포넌트 찾음
    var sm = grid.getSelectionModel().getSelection()[ 0 ]; // grid 선택된 Model 에서 DATA 를 선택한다
    var store = grid.getStore(); // grid에 store get

    if ( sm ) {
      // 그리드에 record 선택되어지면
      Ext.MessageBox.show( {
        // MessageBox 보여준다
        title: '알림',
        msg: '선택항목을 삭제하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function ( btn ) {
          if ( btn == 'yes' ) {
            sm.set( 'OPMAN_CODE', gUserId ); // OPMAN_CODE를 gUserId로 세팅
            sm.set( 'IRU', 'D' ); // IUD를 D 로 세팅
            store.remove( sm ); // store에 선택되어진 data 삭제

            store.sync( {
              // store 서버 전달
              success: function () {
                // 성공했을때
                showToast( '알림', '삭제 하였습니다.' );
              },
              callback: function () {
                // 성공한 다음에 실행
                store.reload();
              },
            } );
          }
        },
      } );
    } else {
      Ext.Msg.alert( '알림', '삭제할 대상을 선택하세요.' ); //grid에 data가 선택되지 않았을 시 메세지 출력
      return;
    }
  },

  onbeforecheckchange: function ( checkcolumn, rowIndex, checked, eOpts ) {
    //체크박스 한개만 선택
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var dataIndex = checkcolumn.dataIndex;

    // DEFAULT_CUST 체크박스인 경우 - 기본 거래처는 한개만 선택 가능
    if ( dataIndex === 'DEFAULT_CUST' ) {
      for ( var i = 0; i < store.getCount(); i++ ) {
        var record = store.getAt( i );
        if ( i != rowIndex ) {
          //rowIndex가 i가 아닐때
          record.set( 'DEFAULT_CUST', false ); //DEFAULT_CUST false 셋팅
        }
      }
    }

    // AF_FLAG 체크박스인 경우 - 후가공연동도 한개만 선택 가능
    if ( dataIndex === 'AF_FLAG' ) {
      for ( var i = 0; i < store.getCount(); i++ ) {
        var record = store.getAt( i );
        if ( i != rowIndex ) {
          //rowIndex가 i가 아닐때
          record.set( 'AF_FLAG', false ); //AF_FLAG false 셋팅
        }
      }
    }
  },
  onKeyDown: function ( textfield, event, options ) {
    var me = this;

    console.log( textfield.name );

    switch ( textfield.name ) {
      case 'tf_CustName': {
        if ( event.getKey() == event.ENTER && textfield.getValue().length > 0 ) {
          var win;
          if ( !win ) {
            win = Ext.create( 'iPlusERP.view.common.window.FrmCO203_Window' );
            win.getController().pCtrl = me;
            win.getController().pLocation = textfield; // field(=textfield전체)를 위치를 win창에 보내기
            win.getController().pParam1 = '';
            win.getController().pParam2 = '';
          }
          win.show();
          win.down( '#tf_Search' ).setValue( textfield.getValue() );
          win.getController().onView();
        }
        break;
      }
    }
  },

  onOpenWindow_Grid: function ( field ) {
    // 거래처명 윈도우 팝업창 오픈
    var me = this;

    switch ( field.dataIndex ) {
      case 'CUSTOMER_NAME': {
        var win;
        if ( !win ) {
          win = Ext.create( 'iPlusERP.view.common.window.AddCustomer' );
          win.getController().pCtrl = me;
          win.getController().pLocation = field;
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
          win.getController().onView();
        }
        win.show();
        break;
      }
    }
  },

  onBtn_AddCustomer: function ( btn ) {
    //거래처 추가 버튼 클릭시 생성하는 win
    var me = this;

    var win;
    if ( !win ) {
      win = Ext.create( 'iPlusERP.view.common.window.AddCustomer' );
      win.getController().pCtrl = me;
      win.getController().pLocation = btn.up( 'grid' );
      win.getController().pSingleFlag = '2';
      win.getController().pParam1 = '';
      win.getController().pParam2 = '';
      win
        .down( '#grid_Customer' )
        .columnManager.getHeaderByDataIndex( 'SELECT' )
        .setHidden( false );
      win.down( '#panel_BtnAll' ).setHidden( false );
      win.down( '#grid_SelectCustomer' ).setHidden( false );
      win.getController().onView();
    }
    win.show();
  },

  onSetSingleCustomer: function ( field, pRecord ) {
    // 더블클릭시 거래처명 및 코드 셋팅
    var me = this;

    console.log( field );
    var record = field.ownerCt.context.record;

    record.set( 'CUSTOMER_CODE', pRecord.get( 'CUSTOMER_CODE' ) ); //win창에 CUSTOMER_CODE get하고 view창에 CUSTOMER_CODE 셋팅
    record.set( 'CUSTOMER_NAME', pRecord.get( 'CUSTOMER_NAME' ) ); //win창에 CUSTOMER_NAME get하고 view창에 CUSTOMER_NAME 셋팅
  },

  onSet_CUSTOMER_Multi: function ( grid, pStore ) {
    var me = this;

    var grid = me.getView().down( '#grid_Unit_Purchase' );
    var store = grid.getStore();
    var grid_01 = me.getView().down( '#grid_Material' );
    var sm = grid_01.getSelectionModel().getSelection()[ 0 ];

    pStore.each( function ( record, index ) {
      var record = {
        CUSTOMER_CODE: record.get( 'CUSTOMER_CODE' ),
        CUSTOMER_NAME: record.get( 'CUSTOMER_NAME' ),
        DEFAULT_CUST: false,
        MATERIAL_CODE: sm.get( 'MATERIAL_CODE' ),
        UPRICE_UNIT: '003',
        VAT_FLAG: '1',
        VAT_IN_FLAG: '1',
        INPUT_UPRICE: '0.0',
        FOR_UPRICE: '0.0',
        INPUT_UPRICE2: '0.0',
        FOR_UPRICE2: '0.0',
        ORDER_GBN_CODE: '001',
        CURRENCY_CODE: '000001',
        APPLY_DATE: getServerDateSync(),
        BASE_NAME: '',
        OPTIME: '',
        OPMAN_CODE: gUserId,
        IRU: 'IU',
      };
      store.add( record );
    } );
  },

  onSetUnit: function ( value, meta, rec ) {
    var me = this;

    var store = me.getViewModel().getStore( 'cboStore_PriceUnit' );
    if ( value ) {
      var record = store.findRecord( 'UPRICE_UNIT', value );
      if ( record ) {
        return record.get( 'UPRICE_UNIT_NAME' );
      }
    }
  },

  onExcel: function () {
    var me = this;

    var grid = me.getView().down( '#grid_Material' );
    var sm = grid.getSelectionModel().getSelection()[ 0 ];

    if ( !sm ) {
      Ext.Msg.alert( '알림', '제품을 선택하세요.' ); //엑셀에서 제품을 선택하지 않았을때 메시지 박스 표시
      return;
    }

    var tabpanel = this.getView().down( 'tabpanel' ); //패널 itemId
    for ( var i = tabpanel.items.length; i > -1; i-- ) {
      //탭패널에서 items 갯수부터 -1까지 1씩 감소
      var tabs = tabpanel.items.items[ i ];

      tabpanel.setActiveTab( tabs ); //탭패널에 활성화된 패널 셋팅
    }

    var excelArray = []; //excel 배열선언

    excelArray.push( me.getView().down( '#grid_Material' ) ); // 품목
    excelArray.push( me.getView().down( '#grid_Unit_Purchase' ) ); // 구매단가
    excelArray.push( me.getView().down( '#grid_UnitPurchase_Records' ) ); // 구매단가 이력
    excelArray.push( me.getView().down( '#grid_IN_History' ) ); // 입고내역

    var win;
    if ( !win ) {
      win = Ext.create( 'iPlusERP.view.common.window.FrmSY112_Window' );
      win.getController().pCtrl = me;
      win.getController().pLocation = '';
      win.getController().pParam1 = excelArray;
      win.getController().pParam2 = '';
      win.getController().onSetExcel();
    }
    win.show();
  },

  onClearTrigger: function ( field ) {
    //clear버튼 클릭 함수
    var me = this;

    field.setValue( '' ); //field '' 셋팅
  },

  onChange: function ( field, value ) {
    var me = this;
    switch ( field.itemId ) {
      case 'date_01': {
        //datefield itemId
        value.setMonth( value.getMonth() - 1 ); //value에 getMonth-1 값
        me.getView().down( '#date' ).setValue( value ); //datefield에 value 값을 셋팅
      }
    }
  },
} );
