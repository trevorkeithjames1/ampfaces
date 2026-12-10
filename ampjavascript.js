define(['pipAPI', 'https://cdn.jsdelivr.net/gh/baranan/minno-tasks@0.*/amp/qualtrics/qamp.js'], function(APIConstructor, ampExtension){

	var API = new APIConstructor();
	
	
	return ampExtension({
		primeCats :  [
			{
				nameForFeedback : 'Black people',  //Will be used in the user feedback 
				nameForLogging : 'Black people', //Will be used in the logging
				//An array of all media objects for this category.
				mediaArray : [
				    {image : 'BlackN1.jpg'}, 
					{image : 'BlackN2.jpg'}, 
					{image : 'BlackN3.jpg'}, 
					{image : 'BlackN4.jpg'}, 
					{image : 'BlackN1.jpg'}, 
					{image : 'BlackN2.jpg'}, 
					{image : 'BlackN3.jpg'}, 
					{image : 'BlackN4.jpg'}, 
					{image : 'BlackN1.jpg'}, 
					{image : 'BlackN2.jpg'}, 
					{image : 'BlackN3.jpg'}, 
					{image : 'BlackN4.jpg'}]

			}, 
			{
				nameForFeedback : 'White people',  //Will be used in the user feedback 
				nameForLogging : 'White people', //Will be used in the logging
				//An array of all media objects for this category.
				mediaArray : [
				    {image : 'WhiteN1.jpg'}, 
					{image : 'WhiteN2.jpg'}, 
					{image : 'WhiteN3.jpg'}, 
					{image : 'WhiteN4.jpg'}, 
					{image : 'WhiteN1.jpg'}, 
					{image : 'WhiteN2.jpg'}, 
					{image : 'WhiteN3.jpg'}, 
					{image : 'WhiteN4.jpg'}, 
					{image : 'WhiteN1.jpg'}, 
					{image : 'WhiteN2.jpg'}, 
					{image : 'WhiteN3.jpg'}, 
					{image : 'WhiteN4.jpg'}]
			}
		],

		examplePrimeStimulus : 
		{
			nameForLogging : 'examplePrime', //Will be used in the logging
			//An array of all media objects for this category.
			mediaArray : [{image : 'ampchair.jpg'}, {image : 'amplamp.jpg'}, {image : 'ampumbrella.jpg'}]
		},

		base_url : {//Where are your images at?
			image : 'https://trevorkeithjames1.github.io/ampfaces/images/'
		}
	});
});
