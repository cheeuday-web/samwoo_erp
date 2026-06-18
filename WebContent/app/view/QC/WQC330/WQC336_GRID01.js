/***************************************************************************
 * 프로그램명 : 품질관리>시정조치요구/결과>부적합접수/처리등록 현황 그리드
 * 파  일  명 : WQC330_GRID01
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.10.23
 * 수정이력 
 *    1. 2020.10.23
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 부적합접수/처리등록 현황과 등록화면의 선택도움폼(WQC335_WIN02)에서 공동으로 사용하는 그리드
 ***************************************************************************/
Ext.define('iPlusERP.view.QC.WQC330.WQC330_GRID01', {
    extend: 'Ext.grid.Panel',
    xtype: 'WQC330_GRID01',
    excelTitle: '거래처기준 잔액',
	viewConfig: {
		emptyText: '<center>조회내역이 없습니다.</center>',
		stripeRows: false,
		enableTextSelection: true,
		getRowClass: function (record) {
			return 'boldText';
		},
		listeners: {
			refresh: function(dataview) {
				Ext.each(dataview.panel.columns, function(column) {
					if (column.autoSizeColumn == true) {
						column.autoSize();
					}
				});
			}
		}
	},
	plugins: [
		{
			ptype: 'gridexporter',
		}
	],
    features: [{
        ftype: 'summary',
        dock: 'bottom'
    }],
	columns: [
        {
            xtype: 'rownumberer',
            style: 'text-align:center;',
            width: gColdWidth_RowNumber3,
            align: 'center',
            dataIndex: 'string',
            text: 'No',
            locked : true,
            summaryType: 'sum',
	        summaryRenderer: function(value, summaryData, dataIndex) {
	        	return '합계';
	        }
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            width: gColdWidth_MainKeyNo,
            align: 'center',
            dataIndex: 'INCONGRUITY_REQ_NO',
            text: 'NC No',
            menuDisabled: 'false',
            sortable: 'false',
            locked : true,
            exportStyle: {
            	alignment: { horizontal: 'center' },
            	width: 200
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'datecolumn',
            style: 'text-align:center;',
            dataIndex: 'REQ_TIME',
            text: '발생일',
            align : 'center',
			format: 'Y-m-d',
			width: gColdWidth_Date,
			exportRenderer: true,
			exportStyle: {
				alignment: { horizontal: 'center' },
            	width: 140
            },
        },
        {
        	xtype: 'gridcolumn',
        	style: 'text-align:center;',
        	align : 'left',
        	dataIndex: 'OPMAN_NAME',
        	text: '접수등록자',
        	minWidth: 70, 
        	autoSizeColumn: true,
        	exportStyle: {
        		width: 140
        	},
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'LINK_GBN_NAME',
            text: '발생구분',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'LINK_NO',
            text: '관계번호',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
	        xtype: 'gridcolumn',
	        text: '제품정보',
	        columns: [
	            {
	                xtype: 'gridcolumn',
	                style: 'text-align:center;',
	                align : 'center',
	                dataIndex: 'PARENT_ITEM_CODE',
	                text: '품목코드',
	                minWidth: 70, 
	                autoSizeColumn: true,
	                exportStyle: {
	                	width: 140
	                },
	            	renderer: 'onRenderer_Filter'
	            },
	            {
	            	xtype: 'gridcolumn',
	            	style: 'text-align:center;',
	            	align : 'center',
	            	dataIndex: 'PARENT_ITEM_NAME',
	            	text: '품목명',
	            	width: 120,
//	            	autoSizeColumn: true,
	            	exportStyle: {
	            		width: 140
	            	},
	            	renderer: 'onRenderer_Filter'
	            },
        	]
		},
		{
			xtype: 'gridcolumn',
			text: '자재정보',
			columns: [
				{
					xtype: 'gridcolumn',
					style: 'text-align:center;',
					align : 'center',
					dataIndex: 'TARGET_ITEM_CODE',
					text: '품목코드',
					minWidth: 70, 
					autoSizeColumn: true,
					exportStyle: {
						width: 140
					},
		        	renderer: 'onRenderer_Filter'
				},
				{
					xtype: 'gridcolumn',
					style: 'text-align:center;',
					align : 'center',
					dataIndex: 'TARGET_ITEM_NAME',
					text: '품목명',
					width: 120, 
//					autoSizeColumn: true,
					exportStyle: {
						width: 140
					},
		        	renderer: 'onRenderer_Filter'
				},
			]
		},
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'REQ_TXT',
            text: '불량현상',
            width: 130, 
//            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'PLAN_DEPT_NAME',
            text: '조치부서',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'INCON_GBN1_NAME',
            text: '부품군',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'INCON_GBN2_NAME',
            text: '불량유형',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'numbercolumn',
            style: 'text-align:center;',
            align : 'end',
            dataIndex: 'ISSUE_QTY',
            text: '부적합수량',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        },
        {
            xtype: 'numbercolumn',
            style: 'text-align:center;',
            align : 'end',
            dataIndex: 'TOT_QTY',
            text: '총수량',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        },
        {
            xtype: 'numbercolumn',
            style: 'text-align:center;',
            align : 'end',
            dataIndex: 'NG_PER',
            text: '불량율(%)',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'PLAN_CHARGE_NAME',
            text: '조치담당자',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'D3MANUFACTORY_NAME',
            text: '조치제조사',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'D3CONFIRM_NAME',
            text: '판정',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'D3SOLUTION_NAME',
            text: '임시조치',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'datecolumn',
            style: 'text-align:center;',
            align : 'center',
            dataIndex: 'ACTION_RECEIVE_DATE',
            text: '확인일',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
            exportRenderer: true,
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'D3CAUSE',
            text: '불량분석',
            width: 130, 
//          autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'ACTION_SCALE_NAME',
            text: '횡전개(범위)',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'datecolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'ACTION_FINAL_DATE',
            text: '조치완료일',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
            exportRenderer: true,
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'REPEAT_FLAG_NAME',
            text: '재발여부',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'ACTION_CHARGE_NAME',
            text: '조치처리자',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'datecolumn',
            style: 'text-align:center;',
            align : 'center',
            dataIndex: 'CLEAR_INPUT_DATE',
            text: '개선품 적용일',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
            exportRenderer: true,
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'BASIC_CAUSE_TXT',
            text: '근본원인',
            width: 130, 
//          autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'LEAK_CAUSE_TXT',
            text: '유출원인',
            width: 130, 
//          autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
        	xtype: 'gridcolumn',
        	style: 'text-align:center;',
        	align : 'left',
        	dataIndex: 'MEASURE_LEAK_CAUSE_TXT',
        	text: '유효성확인',
        	width: 130, 
//          autoSizeColumn: true,
        	exportStyle: {
        		width: 140
        	},
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'gridcolumn',
            style: 'text-align:center;',
            align : 'left',
            dataIndex: 'CONFIRM_CHARGE_NAME',
            text: '승인자',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
        	renderer: 'onRenderer_Filter'
        },
        {
            xtype: 'datecolumn',
            style: 'text-align:center;',
            align : 'center',
            dataIndex: 'ACTION_CONFIRM_DATE',
            text: '승인일',
            minWidth: 70, 
            autoSizeColumn: true,
            exportStyle: {
            	width: 140
            },
            exportRenderer: true,
        },
	],
});