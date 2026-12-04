define(['pipAPI', 'https://cdn.jsdelivr.net/gh/baranan/minno-tasks@0.*/amp/qualtrics/qamp.js'], function(APIConstructor, ampExtension){

	var API = new APIConstructor();
	
	
	return ampExtension({
		primeCats :  [
			{
				nameForFeedback : 'Black people',  //Will be used in the user feedback 
				nameForLogging : 'Black people', //Will be used in the logging
				//An array of all media objects for this category.
				mediaArray : [
				    {image : 'TurkneuA1.jpg'}, 
					{image : 'TurkneuA2.jpg'}, 
					{image : 'TurkneuA3.jpg'}, 
					{image : 'TurkneuB1.jpg'}, 
					{image : 'TurkneuB2.jpg'}, 
					{image : 'TurkneuB3.jpg'}, 
					{image : 'TurkposC1.jpg'}, 
					{image : 'TurkposC2.jpg'}, 
					{image : 'TurkposC3.jpg'}, 
					{image : 'TurkposD1.jpg'}, 
					{image : 'TurkposD2.jpg'}, 
					{image : 'TurkposD3.jpg'}]

			}, 
			{
				nameForFeedback : 'White people',  //Will be used in the user feedback 
				nameForLogging : 'White people', //Will be used in the logging
				//An array of all media objects for this category.
				mediaArray : [
				    {image : 'WhiteneuA1.jpg'}, 
					{image : 'WhiteneuA2.jpg'}, 
					{image : 'WhiteneuA3.jpg'}, 
					{image : 'WhiteneutB1.jpg'}, 
					{image : 'WhiteneutB2.jpg'}, 
					{image : 'WhiteneutB3.jpg'}, 
					{image : 'WhiteposC1.jpg'}, 
					{image : 'WhiteposC2.jpg'}, 
					{image : 'WhiteposC3.jpg'}, 
					{image : 'WhiteposD1.jpg'}, 
					{image : 'WhiteposD2.jpg'}, 
					{image : 'WhiteposD3.jpg'}]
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
