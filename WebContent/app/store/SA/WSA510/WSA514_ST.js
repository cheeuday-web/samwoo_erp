/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>월/분기별 매출 집계
 * 파  일  명 : WSA514_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.29
 * 수정이력
 *    1. 2019.04.29
 *       - 수정자   : 손다연
 *       - 수정내역 :
 * 설      명 : 월/분기별 매출 집계 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA510.WSA514_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA514_ST',

    stores: {
		gridStore_00: {
		      fields: [
		        {
		          name: 'TOTAL_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'TOTAL_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'Q1_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'Q1_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'Q2_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'Q2_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'Q3_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'Q3_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'Q4_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'Q4_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH1_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH1_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH2_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH2_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH3_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH3_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH4_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH4_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH5_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH5_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH6_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH6_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH7_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH7_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH8_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH8_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH9_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH9_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH10_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH10_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH11_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH11_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH12_QTY',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		        {
		          name: 'MONTH12_AMT',
		          type: 'float',
		          convert: function (value) {
		            return value > 0 ? parseFloat(value) : null;
		          },
		        },
		      ],
		      autoLoad: false,
		      proxy: {
		        type: 'ajax',
		        api: {
		          read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA514_04_LIST',
		        },
		        reader: {
		          type: 'json',
		          rootProperty: 'data',
		        },
		      },
		},
        gridStore_01: {
			fields: [
				{
					name: 'TOTAL_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'TOTAL_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q1_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q1_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q2_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q2_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q3_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q3_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q4_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q4_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH1_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH1_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH2_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH2_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH3_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH3_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH4_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH4_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH5_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH5_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH6_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH6_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH7_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH7_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH8_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH8_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH9_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH9_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH10_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH10_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH11_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH11_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH12_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH12_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
			],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA514_01_LIST',
                },
				reader: {
					type: 'json',
					rootProperty: 'data',
				},
			},
		},
        gridStore_02: {
			fields: [
				{
					name: 'TOTAL_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'TOTAL_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q1_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q1_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q2_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q2_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q3_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q3_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q4_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q4_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH1_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH1_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH2_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH2_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH3_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH3_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH4_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH4_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH5_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH5_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH6_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH6_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH7_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH7_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH8_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH8_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH9_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH9_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH10_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH10_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH11_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH11_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH12_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH12_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
			],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA514_02_LIST',
                },
				reader: {
					type: 'json',
					rootProperty: 'data',
				},
			},
		},
        gridStore_03: {
			fields: [
				{
					name: 'TOTAL_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'TOTAL_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q1_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q1_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q2_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q2_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q3_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q3_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q4_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'Q4_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH1_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH1_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH2_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH2_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH3_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH3_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH4_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH4_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH5_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH5_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH6_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH6_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH7_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH7_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH8_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH8_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH9_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH9_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH10_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH10_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH11_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH11_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH12_QTY',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
				{
					name: 'MONTH12_AMT',
					type: 'float',
					convert: function (value) {
						return value !== null && value !== undefined
							? parseFloat(value)
							: null;
					},
				},
			],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA514_03_LIST',
                },
				reader: {
					type: 'json',
					rootProperty: 'data',
				},
			},
		},
        gridStore_04: {
            fields: [
                {
                    name: 'TOTAL_QTY',
                    type: 'float',
                },
                {
                    name: 'TOTAL_AMT',
                    type: 'float',
                },
                {
                    name: 'Q1_QTY',
                    type: 'float',
                },
                {
                    name: 'Q1_AMT',
                    type: 'float',
                },
                {
                    name: 'Q2_QTY',
                    type: 'float',
                },
                {
                    name: 'Q2_AMT',
                    type: 'float',
                },
                {
                    name: 'Q3_QTY',
                    type: 'float',
                },
                {
                    name: 'Q3_AMT',
                    type: 'float',
                },
                {
                    name: 'Q4_QTY',
                    type: 'float',
                },
                {
                    name: 'Q4_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH1_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH1_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH2_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH2_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH3_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH3_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH4_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH4_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH5_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH5_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH6_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH6_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH7_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH7_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH8_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH8_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH9_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH9_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH10_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH10_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH11_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH11_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH12_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH12_AMT',
                    type: 'float',
                },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA514_04_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'items',
                },
            },
        },
        gridStore_05: {
            fields: [
                {
                    name: 'SALES_QTY',
                    type: 'float',
                },
                {
                    name: 'SALES_SUP_AMOUNT',
                    type: 'float',
                },
                {
                    name: 'SALES_VAT_AMOUNT',
                    type: 'float',
                },
                {
                    name: 'SALES_TOTAL_AMOUNT',
                    type: 'float',
                },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA514_05_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'items',
                },
            },
        },
        gridStore_06: {
            fields: [
                {
                    name: 'TOTAL_QTY',
                    type: 'float',
                },
                {
                    name: 'TOTAL_AMT',
                    type: 'float',
                },
                {
                    name: 'Q1_QTY',
                    type: 'float',
                },
                {
                    name: 'Q1_AMT',
                    type: 'float',
                },
                {
                    name: 'Q2_QTY',
                    type: 'float',
                },
                {
                    name: 'Q2_AMT',
                    type: 'float',
                },
                {
                    name: 'Q3_QTY',
                    type: 'float',
                },
                {
                    name: 'Q3_AMT',
                    type: 'float',
                },
                {
                    name: 'Q4_QTY',
                    type: 'float',
                },
                {
                    name: 'Q4_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH1_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH1_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH2_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH2_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH3_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH3_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH4_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH4_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH5_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH5_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH6_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH6_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH7_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH7_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH8_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH8_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH9_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH9_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH10_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH10_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH11_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH11_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH12_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH12_AMT',
                    type: 'float',
                },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA514_06_LIST',
                },

                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'items',
                },
            },
        },
        gridStore_07: {
            fields: [
                {
                    name: 'TOTAL_QTY',
                    type: 'float',
                },
                {
                    name: 'TOTAL_AMT',
                    type: 'float',
                },
                {
                    name: 'Q1_QTY',
                    type: 'float',
                },
                {
                    name: 'Q1_AMT',
                    type: 'float',
                },
                {
                    name: 'Q2_QTY',
                    type: 'float',
                },
                {
                    name: 'Q2_AMT',
                    type: 'float',
                },
                {
                    name: 'Q3_QTY',
                    type: 'float',
                },
                {
                    name: 'Q3_AMT',
                    type: 'float',
                },
                {
                    name: 'Q4_QTY',
                    type: 'float',
                },
                {
                    name: 'Q4_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH1_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH1_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH2_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH2_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH3_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH3_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH4_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH4_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH5_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH5_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH6_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH6_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH7_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH7_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH8_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH8_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH9_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH9_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH10_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH10_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH11_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH11_AMT',
                    type: 'float',
                },
                {
                    name: 'MONTH12_QTY',
                    type: 'float',
                },
                {
                    name: 'MONTH12_AMT',
                    type: 'float',
                },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA514_07_LIST',
                },

                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'items',
                },
            },
        },
        storeCombo_Plant: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '132', //301
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        storeCombo_Unit: {
            // 사업장
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '518',
                },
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
        },
        cboStore_Plant: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '132', //301
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
    },
});
